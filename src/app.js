// OmniBard 2.0 - Главный UI-контроллер пульта мастера НРИ

import { AudioEngine } from "./audio-engine.js";
import {
  BUILTIN_PRESETS,
  DEFAULT_VOLUMES,
  ENV_LAYERS,
  INTENSITIES,
  LOCATIONS,
  MOODS,
  SFX_CATEGORIES,
  SFX_PADS,
  WEATHER_LAYERS,
  formatSceneSubtitle,
  getLocation,
  getMood,
  normalizeScene
} from "./catalog.js";
import { iconSvg } from "./icons.js";
import {
  deleteMediaBlob,
  exportSettingsJson,
  loadAppState,
  loadMediaBlob,
  parseImportedJson,
  saveAppState,
  saveMediaBlob
} from "./storage.js";
import { StageVisualizer } from "./visualizer.js";

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatTime(sec) {
  const s = Number.isFinite(sec) ? Math.max(0, Math.floor(sec)) : 0;
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export class OmniBardApp {
  constructor(root) {
    this.root = root;
    this.engine = new AudioEngine();
    this.state = loadAppState();
    this.playing = false;
    this.combatActive = false;
    this.preCombatScene = null;
    this.lastMaster = this.state.volumes.master || 0.82;
    this.activeCampaign = "Все";
    this.mobileTab = "center"; // left | center | right
    this.modal = null; // null | { type: "save" | "edit" | "tracks" | "hotkeys" | "sfxCustom", data? }
    this.toastText = "";
    this.toastTimer = null;
    this.visualizer = null;
    this.tickTimer = null;

    this.engine.setErrorListener((msg) => this.showToast(msg));
    this.engine.setScene(this.state.scene);
    this.engine.setVolumes(this.state.volumes);
    this.engine.setTransition(this.state.transition);
  }

  async init() {
    this.renderShell();
    this.bindGlobalEvents();
    await this.restoreCustomMedia();
    this.syncDynamicUI();
    this.tickTimer = setInterval(() => this.updatePlaybackTick(), 350);
  }

  async restoreCustomMedia() {
    // Восстанавливаем загруженные пользовательские треки и SFX из IndexedDB
    for (const meta of this.state.customMeta.music || []) {
      const blob = await loadMediaBlob(`music:${meta.id}`);
      if (blob) {
        this.engine.registerCustomMusic(meta, URL.createObjectURL(blob));
      }
    }
    const sfxMeta = this.state.customMeta.sfx || {};
    for (const padId of Object.keys(sfxMeta)) {
      const blob = await loadMediaBlob(`sfx:${padId}`);
      if (blob) {
        this._pendingCustomSfx = this._pendingCustomSfx || {};
        this._pendingCustomSfx[padId] = blob;
      }
    }
  }

  async hydratePendingSfx() {
    if (!this._pendingCustomSfx) return;
    const entries = Object.entries(this._pendingCustomSfx);
    this._pendingCustomSfx = null;
    for (const [padId, blob] of entries) {
      try {
        await this.engine.loadCustomSfxBlob(padId, blob);
      } catch {
        // ignore decode error
      }
    }
  }

  persist() {
    saveAppState(this.state);
  }

  showToast(text) {
    this.toastText = text;
    const el = this.root.querySelector("#toast-el");
    if (el) {
      el.textContent = text;
      el.classList.add("is-visible");
    }
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toastText = "";
      if (el) el.classList.remove("is-visible");
    }, 2800);
  }

  updateScene(patch, { exitCombat = false } = {}) {
    if (exitCombat && this.combatActive) {
      this.combatActive = false;
      this.preCombatScene = null;
    }
    this.state.scene = normalizeScene({ ...this.state.scene, ...patch });
    this.engine.setScene(this.state.scene);
    this.persist();
    this.syncDynamicUI();
  }

  updateVolumes(patch) {
    this.state.volumes = { ...this.state.volumes, ...patch };
    this.engine.setVolumes(this.state.volumes);
    this.persist();
    this.updateMixerValues();
  }

  async togglePlay() {
    if (this.playing) {
      this.engine.pause(0.45);
      this.playing = false;
      this.syncDynamicUI();
      return;
    }
    try {
      await this.engine.start();
      await this.hydratePendingSfx();
      this.playing = true;
      this.syncDynamicUI();
    } catch {
      this.playing = false;
      this.syncDynamicUI();
    }
  }

  fadeStop() {
    if (!this.playing) return;
    this.engine.pause(this.state.transition);
    this.playing = false;
    this.showToast(`Плавная остановка (${this.state.transition.toFixed(1)} с)`);
    this.syncDynamicUI();
  }

  toggleMute() {
    if (this.state.volumes.master > 0) {
      this.lastMaster = this.state.volumes.master;
      this.updateVolumes({ master: 0 });
      this.showToast("Звук выключен");
    } else {
      this.updateVolumes({ master: this.lastMaster || 0.82 });
      this.showToast("Звук включён");
    }
    this.syncHeaderAndTransport();
  }

  toggleCombat() {
    if (!this.combatActive) {
      this.preCombatScene = JSON.parse(JSON.stringify(this.state.scene));
      this.combatActive = true;
      this.state.scene = normalizeScene({
        ...this.state.scene,
        mood: "tense",
        intensity: 3,
        bardEnabled: false,
        musicEnabled: true,
        selectedTrackId: null
      });
      this.engine.setScene(this.state.scene);
      this.showToast("Режим боя! Тревожная локация и боевая музыка");
    } else {
      this.combatActive = false;
      if (this.preCombatScene) {
        this.state.scene = normalizeScene(this.preCombatScene);
        this.preCombatScene = null;
      } else {
        this.state.scene = normalizeScene({ ...this.state.scene, mood: "calm", intensity: 1 });
      }
      this.engine.setScene(this.state.scene);
      this.showToast("Бой окончен - возврат к предыдущей сцене");
    }
    this.persist();
    this.syncDynamicUI();
  }

  setLocation(locId) {
    const loc = getLocation(locId);
    const next = {
      ...this.state.scene,
      location: locId,
      indoor: !loc.outdoor,
      selectedTrackId: null
    };
    // Если ночь и переходим в закрытую локацию с включённым nightAuto - убираем уличных сверчков и сов
    if (this.state.scene.nightAuto && !loc.natureNight) {
      next.effects = this.state.scene.effects.filter((e) => e !== "crickets" && e !== "birds");
      next.nightAuto = false;
    }
    this.updateScene(next);
  }

  setTimeOfDay(tod) {
    if (this.state.scene.timeOfDay === tod) return;
    const loc = getLocation(this.state.scene.location);
    let effects = [...this.state.scene.effects];
    let nightAuto = false;
    const nightPair = ["crickets", "birds"];

    if (tod === "night") {
      if (loc.natureNight) {
        const toAdd = nightPair.filter((x) => !effects.includes(x));
        effects.push(...toAdd);
        nightAuto = toAdd.length > 0 || this.state.scene.nightAuto;
      }
    } else if (this.state.scene.nightAuto) {
      effects = effects.filter((x) => !nightPair.includes(x));
    }

    this.updateScene({ timeOfDay: tod, effects, nightAuto });
  }

  toggleIndoor() {
    const nextIndoor = !this.state.scene.indoor;
    this.updateScene({ indoor: nextIndoor });
    if (this.engine.directMode && nextIndoor) {
      this.showToast("В помещении: погода приглушена (для EQ-фильтра запустите .bat)");
    } else {
      this.showToast(nextIndoor ? "Акустика: в помещении (погода за стенами)" : "Акустика: на открытом воздухе");
    }
  }

  async fireSfx(padId, btnEl = null) {
    try {
      await this.hydratePendingSfx();
      await this.engine.triggerSfx(padId);
      const target = btnEl || this.root.querySelector(`[data-sfx="${padId}"]`);
      if (target) {
        target.classList.remove("is-fired");
        void target.offsetWidth;
        target.classList.add("is-fired");
        setTimeout(() => target.classList.remove("is-fired"), 260);
      }
      if (padId === "hush") {
        this.showToast(this.engine.hushActive ? "Тишина в зале! (повторный клик вернёт звук)" : "Звук сцены восстановлен");
        this.renderSfxPanel();
      }
    } catch {
      this.showToast("Не удалось воспроизвести эффект");
    }
  }

  // Сохранение / обновление / загрузка сцен
  openSaveModal(existingScene = null) {
    this.modal = existingScene
      ? { type: "edit", data: existingScene }
      : { type: "save", data: null };
    this.renderModal();
  }

  saveSceneFromModal(name, campaign, overwriteId = null) {
    const cleanName = name.trim() || formatSceneSubtitle(this.state.scene);
    const cleanCamp = campaign.trim() || "Общие сцены";
    if (overwriteId) {
      this.state.saved = this.state.saved.map((item) =>
        item.id === overwriteId
          ? { ...this.state.scene, id: overwriteId, name: cleanName, campaign: cleanCamp }
          : item
      );
      this.showToast(`Сцена «${cleanName}» обновлена`);
    } else {
      const entry = {
        ...this.state.scene,
        id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        name: cleanName,
        campaign: cleanCamp
      };
      this.state.saved = [entry, ...this.state.saved];
      this.showToast(`Сцена «${cleanName}» сохранена`);
    }
    this.persist();
    this.closeModal();
    this.renderScenesPanel();
  }

  overwriteSceneQuick(id) {
    const item = this.state.saved.find((s) => s.id === id);
    if (!item) return;
    this.state.saved = this.state.saved.map((s) =>
      s.id === id ? { ...this.state.scene, id: s.id, name: s.name, campaign: s.campaign } : s
    );
    this.persist();
    this.showToast(`Текущий микс записан в «${item.name}»`);
    this.renderScenesPanel();
  }

  loadPreset(preset) {
    this.combatActive = preset.intensity >= 3 && preset.mood === "tense";
    this.preCombatScene = null;
    this.updateScene(preset);
    this.showToast(`Загружена сцена «${preset.name}»`);
  }

  deleteSavedScene(id) {
    this.state.saved = this.state.saved.filter((s) => s.id !== id);
    this.persist();
    this.showToast("Сцена удалена");
    this.renderScenesPanel();
  }

  exportPresets() {
    const json = exportSettingsJson(this.state);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `omnibard-scenes-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    this.showToast("Сцены и настройки экспортированы в JSON");
  }

  async importPresetsFile(file) {
    try {
      const text = await file.text();
      const parsed = parseImportedJson(text);
      const existingIds = new Set(this.state.saved.map((s) => s.id));
      const merged = [
        ...parsed.saved.filter((s) => !existingIds.has(s.id)),
        ...this.state.saved
      ];
      this.state.saved = merged;
      if (parsed.volumes) this.updateVolumes(parsed.volumes);
      if (parsed.transition) {
        this.state.transition = parsed.transition;
        this.engine.setTransition(parsed.transition);
      }
      this.persist();
      this.renderScenesPanel();
      this.renderMixerPanel();
      this.showToast(`Импортировано сцен: ${parsed.saved.length}`);
    } catch (err) {
      this.showToast(err instanceof Error ? err.message : "Ошибка импорта JSON");
    }
  }

  async handleCustomMusicUpload(files) {
    let added = 0;
    for (const file of files) {
      if (!file.type.startsWith("audio/") && !/\.(mp3|wav|ogg|m4a|flac)$/i.test(file.name)) continue;
      const id = `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
      const title = file.name.replace(/\.[^.]+$/, "");
      const meta = { id, title, composer: "Свой трек", duration: 180 };
      try {
        await saveMediaBlob(`music:${id}`, file);
      } catch {
        // даже если IDB недоступен, трек отработает в текущей сессии
      }
      this.engine.registerCustomMusic(meta, URL.createObjectURL(file));
      this.state.customMeta.music = [...(this.state.customMeta.music || []), meta];
      added++;
    }
    if (added > 0) {
      this.persist();
      this.showToast(`Добавлено своих треков: ${added}`);
      if (this.modal?.type === "tracks") this.renderModal();
    }
  }

  async removeCustomMusicTrack(id) {
    this.engine.removeCustomMusic(id);
    this.state.customMeta.music = (this.state.customMeta.music || []).filter((m) => m.id !== id);
    await deleteMediaBlob(`music:${id}`);
    if (this.state.scene.selectedTrackId === id) {
      this.updateScene({ selectedTrackId: null });
    }
    this.persist();
    if (this.modal?.type === "tracks") this.renderModal();
    this.showToast("Пользовательский трек удалён");
  }

  async handleCustomSfxUpload(padId, file) {
    try {
      await saveMediaBlob(`sfx:${padId}`, file);
    } catch {
      // session fallback
    }
    try {
      await this.engine.loadCustomSfxBlob(padId, file);
      this.state.customMeta.sfx = {
        ...(this.state.customMeta.sfx || {}),
        [padId]: { name: file.name }
      };
      this.persist();
      this.renderSfxPanel();
      this.showToast(`Свой звук назначен на кнопку (${file.name})`);
    } catch {
      this.showToast("Не удалось декодировать аудиофайл SFX");
    }
  }

  async resetCustomSfx(padId) {
    this.engine.clearCustomSfx(padId);
    const next = { ...(this.state.customMeta.sfx || {}) };
    delete next[padId];
    this.state.customMeta.sfx = next;
    await deleteMediaBlob(`sfx:${padId}`);
    this.persist();
    this.renderSfxPanel();
    this.showToast("Возвращён встроенный звук эффекта");
  }

  closeModal() {
    this.modal = null;
    const host = this.root.querySelector("#modal-host");
    if (host) host.innerHTML = "";
  }

  // Первичный рендер каркаса
  renderShell() {
    const isFull = this.engine.isWebAudioFullMode();
    this.root.innerHTML = `
      <div class="app-shell" id="app-shell">
        <header class="app-header">
          <div class="brand-block">
            <div class="brand-title-wrap">
              <div class="brand-name"><span class="brand-dot"></span>OMNIBARD 2.0</div>
              <span class="brand-sub">Пульт мастера НРИ · музыка, атмосферы и саундборд</span>
            </div>
            <span class="mode-pill ${isFull ? "is-full" : "is-direct"}" title="${isFull ? "Полноценный Web Audio API: EQ-фильтр помещения, анализатор, процедурные слои" : "Локальный режим file://. Для EQ-фильтра и анализатора запускайте через Запустить OmniBard.bat"}">
              ${isFull ? "Web Audio Pro" : "Автономный file://"}
            </span>
          </div>

          <div class="header-actions">
            <button type="button" class="combat-btn" id="hdr-combat-btn" title="Переключить режим боя (горячая клавиша B)">
              ${iconSvg("swords", 16)}
              <span id="hdr-combat-label">В бой!</span>
              <span class="kbd">B</span>
            </button>
            <button type="button" class="icon-btn" id="hdr-indoor-btn" title="Акустика помещения: приглушает дождь и ветер за стенами (I)">
              ${iconSvg("house", 16)}
              <span id="hdr-indoor-label">Снаружи</span>
            </button>
            <button type="button" class="icon-btn" id="hdr-save-btn" title="Сохранить текущую сцену">
              ${iconSvg("save", 16)}
              <span>Сохранить</span>
            </button>
            <button type="button" class="icon-btn" id="hdr-mute-btn" title="Включить/выключить звук (M)">
              ${iconSvg("volume", 17)}
            </button>
            <button type="button" class="icon-btn" id="hdr-hotkeys-btn" title="Горячие клавиши (?)">
              ${iconSvg("keyboard", 17)}
            </button>
          </div>
        </header>

        <nav class="mobile-tabs" id="mobile-tabs">
          <button type="button" class="mobile-tab" data-mtab="left">${iconSvg("bookmark", 15)} Сцены</button>
          <button type="button" class="mobile-tab is-active" data-mtab="center">${iconSvg("sliders", 15)} Микшер</button>
          <button type="button" class="mobile-tab" data-mtab="right">${iconSvg("swords", 15)} SFX и Звук</button>
        </nav>

        <div class="dm-grid">
          <div class="dm-col dm-col-left" data-col="left">
            <section class="scene-stage" id="scene-stage">
              <div class="scene-artwork" id="scene-artwork">
                ${LOCATIONS.map((l) => `<img data-art="${l.id}" src="${l.artwork}" alt="" draggable="false">`).join("")}
              </div>
              <canvas class="atmosphere-canvas" id="stage-canvas"></canvas>
              <div class="night-stage-wash"></div>
              <div class="scene-vignette"></div>

              <div class="stage-top">
                <div class="stage-status">
                  <span class="status-dot" id="stage-dot"></span>
                  <span id="stage-status-text">Сцена готова</span>
                </div>
                <div class="stage-badges" id="stage-badges"></div>
              </div>

              <div class="stage-copy">
                <p class="meta" id="stage-meta"></p>
                <h1 id="stage-title"></h1>
                <p class="desc" id="stage-desc"></p>
              </div>

              <div class="stage-track">
                <div class="stage-track-row">
                  <div class="stage-track-info">
                    <span class="eyebrow" id="track-eyebrow">Текущая композиция</span>
                    <strong id="track-title">...</strong>
                    <small id="track-sub">...</small>
                  </div>
                  <div class="track-mini-actions">
                    <button type="button" class="mini-icon-btn" id="btn-prev-track" title="Предыдущий трек">${iconSvg("prev", 15)}</button>
                    <button type="button" class="mini-icon-btn" id="btn-next-track" title="Следующий трек (N)">${iconSvg("next", 15)}</button>
                    <button type="button" class="mini-icon-btn" id="btn-loop-track" title="Зациклить текущий трек">${iconSvg("repeat", 15)}</button>
                    <button type="button" class="mini-icon-btn" id="btn-open-tracks" title="Выбрать композицию / загрузить свой MP3">${iconSvg("list", 15)}</button>
                  </div>
                </div>
                <div class="progress-row">
                  <div class="track-progress" id="track-progress" title="Кликните для перемотки">
                    <div class="track-progress-fill" id="track-progress-fill" style="width: 0%"></div>
                  </div>
                  <time class="progress-time" id="track-time">0:00 / 0:00</time>
                </div>
              </div>
            </section>

            <section class="panel" id="scenes-panel"></section>
          </div>

          <div class="dm-col dm-col-center is-mobile-active" data-col="center">
            <section class="panel" id="locations-panel"></section>
            <section class="panel" id="music-panel"></section>
            <section class="panel" id="weather-panel"></section>
            <section class="panel" id="env-panel"></section>
          </div>

          <div class="dm-col dm-col-right" data-col="right">
            <section class="panel" id="sfx-panel"></section>
            <section class="panel" id="mixer-panel"></section>
          </div>
        </div>

        <footer class="transport-bar">
          <div class="transport-inner">
            <div class="transport-left">
              <button type="button" class="play-btn" id="tr-play-btn" title="Играть / Пауза (Space)">
                ${iconSvg("play", 20, 2, "currentColor")}
              </button>
              <div class="transport-meta">
                <span id="tr-scene-label">...</span>
                <strong id="tr-track-label">...</strong>
              </div>
            </div>
            <div class="transport-controls">
              <button type="button" class="icon-btn" id="tr-next-btn" title="Следующий трек (N)">
                ${iconSvg("next", 16)}
              </button>
              <button type="button" class="icon-btn" id="tr-fade-btn" title="Плавно остановить (F)">
                ${iconSvg("stop", 15, 2, "currentColor")}
                <span>Фейд-стоп</span>
              </button>
              <div class="master-quick">
                <button type="button" class="mini-icon-btn" id="tr-mute-btn" title="Выключить звук (M)">${iconSvg("volume", 16)}</button>
                <input type="range" class="range" id="tr-master-slider" min="0" max="100" value="${Math.round(this.state.volumes.master * 100)}">
              </div>
            </div>
          </div>
        </footer>

        <div id="modal-host"></div>
        <div class="toast" id="toast-el" role="status" aria-live="polite"></div>
        <input type="file" id="import-json-input" accept=".json,application/json" style="display:none">
        <input type="file" id="custom-sfx-input" accept="audio/*" style="display:none">
        <input type="file" id="custom-music-input" accept="audio/*" multiple style="display:none">
      </div>
    `;

    const canvas = this.root.querySelector("#stage-canvas");
    this.visualizer = new StageVisualizer(canvas, this.engine);

    this.renderLocationsPanel();
    this.renderMusicPanel();
    this.renderWeatherPanel();
    this.renderEnvPanel();
    this.renderScenesPanel();
    this.renderSfxPanel();
    this.renderMixerPanel();
  }

  syncDynamicUI() {
    const shell = this.root.querySelector("#app-shell");
    if (shell) shell.classList.toggle("is-combat", this.combatActive);

    this.syncStageCard();
    this.syncHeaderAndTransport();
    this.renderLocationsPanel();
    this.renderMusicPanel();
    this.renderWeatherPanel();
    this.renderEnvPanel();
    this.updatePlaybackTick();

    if (this.visualizer) {
      this.visualizer.updateState({
        playing: this.playing,
        intensity: this.state.scene.intensity,
        combat: this.combatActive,
        batterySaver: this.state.batterySaver
      });
    }
  }

  syncHeaderAndTransport() {
    const sc = this.state.scene;
    const combatBtn = this.root.querySelector("#hdr-combat-btn");
    const combatLbl = this.root.querySelector("#hdr-combat-label");
    if (combatBtn && combatLbl) {
      combatBtn.classList.toggle("is-active", this.combatActive);
      combatLbl.textContent = this.combatActive ? "Выйти из боя" : "В бой!";
    }

    const indoorBtn = this.root.querySelector("#hdr-indoor-btn");
    const indoorLbl = this.root.querySelector("#hdr-indoor-label");
    if (indoorBtn && indoorLbl) {
      indoorBtn.classList.toggle("is-active", sc.indoor);
      indoorLbl.textContent = sc.indoor ? "В помещении" : "Снаружи";
    }

    const muted = this.state.volumes.master === 0;
    const hdrMute = this.root.querySelector("#hdr-mute-btn");
    const trMute = this.root.querySelector("#tr-mute-btn");
    if (hdrMute) {
      hdrMute.innerHTML = iconSvg(muted ? "mute" : "volume", 17);
      hdrMute.classList.toggle("is-active", muted);
    }
    if (trMute) {
      trMute.innerHTML = iconSvg(muted ? "mute" : "volume", 16);
    }

    const playBtn = this.root.querySelector("#tr-play-btn");
    if (playBtn) {
      playBtn.innerHTML = this.playing
        ? iconSvg("pause", 19, 2, "currentColor")
        : iconSvg("play", 20, 2, "currentColor");
    }

    const fadeBtn = this.root.querySelector("#tr-fade-btn");
    if (fadeBtn) fadeBtn.disabled = !this.playing;

    const trMaster = this.root.querySelector("#tr-master-slider");
    if (trMaster) trMaster.value = String(Math.round(this.state.volumes.master * 100));
  }

  syncStageCard() {
    const sc = this.state.scene;
    const loc = getLocation(sc.location);
    const mood = getMood(sc.mood);
    const stage = this.root.querySelector("#scene-stage");
    if (!stage) return;

    stage.classList.toggle("is-playing", this.playing);
    stage.classList.toggle("is-night", sc.timeOfDay === "night");

    stage.querySelectorAll("[data-art]").forEach((img) => {
      img.classList.toggle("is-active", img.dataset.art === sc.location);
    });

    const activeLayers =
      Number(sc.musicEnabled) +
      Number(sc.bardEnabled) +
      Number(sc.ambienceEnabled) +
      sc.weather.length +
      sc.effects.length;

    const statusText = this.root.querySelector("#stage-status-text");
    if (statusText) {
      statusText.textContent = this.playing
        ? activeLayers > 0
          ? "Звучит сейчас"
          : "Тишина · слои выкл."
        : "Сцена готова";
    }

    const badges = this.root.querySelector("#stage-badges");
    if (badges) {
      const list = [];
      if (this.combatActive) list.push(`<span class="stage-badge is-combat">БОЙ</span>`);
      if (sc.indoor) list.push(`<span class="stage-badge">В помещении</span>`);
      if (sc.timeOfDay === "night") list.push(`<span class="stage-badge">Ночь</span>`);
      badges.innerHTML = list.join("");
    }

    const meta = this.root.querySelector("#stage-meta");
    const title = this.root.querySelector("#stage-title");
    const desc = this.root.querySelector("#stage-desc");
    if (meta) meta.textContent = `${mood.title} · ${INTENSITIES[sc.intensity].title} · ${sc.timeOfDay === "night" ? "Ночь" : "День"}`;
    if (title) title.textContent = loc.title;
    if (desc) desc.textContent = loc.description;

    const loopBtn = this.root.querySelector("#btn-loop-track");
    if (loopBtn) loopBtn.classList.toggle("is-active", sc.loopTrack);
  }

  updatePlaybackTick() {
    const snap = this.engine.getSnapshot();
    const sc = this.state.scene;
    const track = sc.bardEnabled ? snap.bardTrack : snap.track;
    const cur = sc.bardEnabled ? snap.bardCurrentTime : snap.currentTime;
    const dur = sc.bardEnabled ? snap.bardDuration : snap.duration;
    const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;

    const eyebrow = this.root.querySelector("#track-eyebrow");
    const title = this.root.querySelector("#track-title");
    const sub = this.root.querySelector("#track-sub");
    const fill = this.root.querySelector("#track-progress-fill");
    const time = this.root.querySelector("#track-time");

    if (eyebrow) {
      eyebrow.textContent = sc.bardEnabled
        ? snap.bardBuffering ? "Загружаем песню..." : "Сейчас поёт бард"
        : sc.musicEnabled
          ? snap.buffering ? "Загружаем запись..." : sc.selectedTrackId ? "Выбрано вручную" : "Автоплейлист сцены"
          : "Музыкальная дорожка";
    }
    if (title) title.textContent = sc.musicEnabled || sc.bardEnabled ? track.title : "Музыка выключена";
    if (sub) {
      sub.textContent = sc.bardEnabled
        ? `${track.composer} · песня со словами`
        : sc.musicEnabled
          ? `${track.composer} · ${INTENSITIES[sc.intensity].title}${sc.loopTrack ? " · повтор" : " · автосмена"}`
          : "Остальные слои работают отдельно";
    }
    if (fill) fill.style.width = `${sc.musicEnabled || sc.bardEnabled ? pct : 0}%`;
    if (time) time.textContent = sc.musicEnabled || sc.bardEnabled ? `${formatTime(cur)} / ${formatTime(dur)}` : "--:--";

    const trScene = this.root.querySelector("#tr-scene-label");
    const trTrack = this.root.querySelector("#tr-track-label");
    if (trScene) {
      trScene.textContent = this.combatActive
        ? `БОЙ · ${getLocation(sc.location).shortTitle}`
        : this.playing
          ? `Живое звучание · ${formatSceneSubtitle(sc)}`
          : formatSceneSubtitle(sc);
    }
    if (trTrack) {
      trTrack.textContent = sc.bardEnabled
        ? `${snap.bardTrack.title} - ${snap.bardTrack.composer}`
        : sc.musicEnabled
          ? `${snap.track.title} - ${snap.track.composer}`
          : sc.ambienceEnabled || sc.weather.length > 0 || sc.effects.length > 0
            ? "Атмосферные слои без музыки"
            : "Все дорожки выключены";
    }
  }

  renderLocationsPanel() {
    const el = this.root.querySelector("#locations-panel");
    if (!el) return;
    const sc = this.state.scene;
    const loc = getLocation(sc.location);
    const locVol = Math.round((sc.trackVolumes[`location:${sc.location}`] ?? 1) * 100);

    el.innerHTML = `
      <div class="panel-head">
        <h2>${iconSvg("compass", 16)} Локация и среда</h2>
        <span class="sub">${LOCATIONS.length} сцен · тревожный вариант отмечен точкой</span>
      </div>

      <div class="location-grid">
        ${LOCATIONS.map((item) => `
          <button type="button" class="loc-btn ${sc.location === item.id ? "is-selected" : ""}" data-loc="${item.id}" title="${escapeHtml(item.description)}">
            ${item.hasTense ? `<span class="loc-dot" title="Есть отдельный тревожный эмбиент без разговоров"></span>` : ""}
            ${iconSvg(item.icon, 18)}
            <span>${escapeHtml(item.shortTitle)}</span>
          </button>
        `).join("")}
      </div>

      <div class="main-layer-row ${sc.ambienceEnabled ? "is-active" : ""}" style="margin-top: 12px;">
        <button type="button" class="main-layer-toggle" data-toggle="ambience">
          ${iconSvg(loc.icon, 18)}
          <div class="main-layer-copy">
            <strong>Фон локации: ${escapeHtml(loc.shortTitle)}</strong>
            <small>${escapeHtml(loc.ambienceTitle)}</small>
          </div>
        </button>
        <div class="inline-vol" title="Индивидуальная громкость локации">
          <input type="range" class="range mini" data-track-vol="location:${sc.location}" min="0" max="100" value="${locVol}">
          <span>${locVol}%</span>
        </div>
      </div>

      <div class="env-toggles-row">
        <div class="seg-group">
          <span class="seg-label"><span>Время суток</span><span>${loc.natureNight ? "авто: сверчки/совы" : "закрытая сцена"}</span></span>
          <div class="seg-control">
            <button type="button" class="seg-btn ${sc.timeOfDay === "day" ? "is-selected" : ""}" data-tod="day">${iconSvg("sun", 15)} День</button>
            <button type="button" class="seg-btn ${sc.timeOfDay === "night" ? "is-selected" : ""}" data-tod="night">${iconSvg("moon", 15)} Ночь</button>
          </div>
        </div>
        <div class="seg-group">
          <span class="seg-label"><span>Акустика погоды</span><span>${sc.indoor ? "EQ-фильтр 580 Гц" : "открыто"}</span></span>
          <div class="seg-control">
            <button type="button" class="seg-btn ${!sc.indoor ? "is-selected" : ""}" data-indoor="false">${iconSvg("trees", 15)} Снаружи</button>
            <button type="button" class="seg-btn ${sc.indoor ? "is-selected" : ""}" data-indoor="true">${iconSvg("house", 15)} В помещении</button>
          </div>
        </div>
      </div>
    `;
  }

  renderMusicPanel() {
    const el = this.root.querySelector("#music-panel");
    if (!el) return;
    const sc = this.state.scene;
    const snap = this.engine.getSnapshot();
    const mKey = `music:${snap.track.id}`;
    const bKey = `bard:${snap.bardTrack.id}`;
    const mVol = Math.round((sc.trackVolumes[mKey] ?? 1) * 100);
    const bVol = Math.round((sc.trackVolumes[bKey] ?? 1) * 100);

    el.innerHTML = `
      <div class="panel-head">
        <h2>${iconSvg("music", 16)} Музыка, бард и накал</h2>
        <button type="button" class="sfx-upload-btn" data-action="open-tracks">${iconSvg("list", 13)} Каталог / свой MP3</button>
      </div>

      <div class="main-layer-row ${sc.musicEnabled ? "is-active" : ""}">
        <button type="button" class="main-layer-toggle" data-toggle="music">
          ${iconSvg("music", 18)}
          <div class="main-layer-copy">
            <strong>Музыка · ${sc.musicEnabled ? "Вкл." : "Выкл."}</strong>
            <small>${escapeHtml(snap.track.title)} · ${escapeHtml(snap.track.composer)}</small>
          </div>
        </button>
        <div class="inline-vol" title="Громкость текущей композиции">
          <input type="range" class="range mini" data-track-vol="${mKey}" min="0" max="100" value="${mVol}">
          <span>${mVol}%</span>
        </div>
      </div>

      <div class="main-layer-row ${sc.bardEnabled ? "is-active" : ""}">
        <button type="button" class="main-layer-toggle" data-toggle="bard">
          ${iconSvg("guitar", 18)}
          <div class="main-layer-copy">
            <strong>Бард · ${sc.bardEnabled ? "Поёт" : "Выкл."}</strong>
            <small>${escapeHtml(snap.bardTrack.title)} · ${sc.bardStyle === "lute" ? "спокойная лютня и баллады" : "5 весёлых кабацких песен"}</small>
          </div>
        </button>
        <div class="bard-style-pills" title="Стиль барда">
          <button type="button" class="mini-pill ${sc.bardStyle !== "lute" ? "is-selected" : ""}" data-bard-style="tavern">Кабак</button>
          <button type="button" class="mini-pill ${sc.bardStyle === "lute" ? "is-selected" : ""}" data-bard-style="lute">Лютня</button>
        </div>
        <div class="inline-vol" title="Громкость песни барда">
          <input type="range" class="range mini" data-track-vol="${bKey}" min="0" max="100" value="${bVol}">
          <span>${bVol}%</span>
        </div>
      </div>

      <div class="seg-label" style="margin: 10px 0 6px;"><span>Настроение музыки</span><span>${escapeHtml(getMood(sc.mood).description)}</span></div>
      <div class="pill-grid-5">
        ${MOODS.map((m) => `
          <button type="button" class="pill-btn ${sc.mood === m.id ? "is-selected" : ""}" data-mood="${m.id}">
            ${escapeHtml(m.shortTitle)}
          </button>
        `).join("")}
      </div>

      <div class="seg-label" style="margin: 10px 0 6px;"><span>Уровень напряжения</span><span>${escapeHtml(INTENSITIES[sc.intensity].detail)}</span></div>
      <div class="pill-grid-4">
        ${INTENSITIES.map((it) => `
          <button type="button" class="pill-btn ${it.level === 3 ? "is-combat-slot" : ""} ${sc.intensity === it.level ? "is-selected" : ""}" data-intensity="${it.level}">
            <span>${escapeHtml(it.title)}</span>
            <small>${it.level + 1}</small>
          </button>
        `).join("")}
      </div>

      ${sc.mood === "tense" ? `<div class="note-box">Тревога: в деревне, городе, таверне и лавке убраны смех и разговоры; на рынке звучит сборка прилавков.</div>` : ""}
    `;
  }

  renderWeatherPanel() {
    const el = this.root.querySelector("#weather-panel");
    if (!el) return;
    const sc = this.state.scene;

    el.innerHTML = `
      <div class="panel-head">
        <h2>${iconSvg("rain", 16)} Погода</h2>
        <span class="sub">Сочетайте слои · ползунок прямо на активной плитке</span>
      </div>
      <div class="tiles-grid">
        <div class="sound-tile ${sc.weather.length === 0 ? "is-active" : ""}">
          <button type="button" class="sound-tile-btn" data-weather-clear="1">
            ${iconSvg("mute", 16)}
            <span class="title">Без погоды</span>
          </button>
        </div>
        ${WEATHER_LAYERS.map((w) => {
          const active = sc.weather.includes(w.id);
          const vol = Math.round((sc.trackVolumes[`weather:${w.id}`] ?? 1) * 100);
          return `
            <div class="sound-tile ${active ? "is-active" : ""}" title="${escapeHtml(w.description)}">
              <button type="button" class="sound-tile-btn" data-weather="${w.id}">
                ${iconSvg(w.icon, 16)}
                <span class="title">${escapeHtml(w.title)}</span>
                ${w.procedural ? `<span class="tile-badge-proc">DSP</span>` : ""}
              </button>
              ${active ? `
                <div class="tile-slider-wrap">
                  <input type="range" class="range mini" data-track-vol="weather:${w.id}" min="0" max="100" value="${vol}">
                  <span>${vol}</span>
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  renderEnvPanel() {
    const el = this.root.querySelector("#env-panel");
    if (!el) return;
    const sc = this.state.scene;

    el.innerHTML = `
      <div class="panel-head">
        <h2>${iconSvg("flame", 16)} Окружение</h2>
        <span class="sub">${ENV_LAYERS.length} независимых слоёв</span>
      </div>
      <div class="tiles-grid">
        <div class="sound-tile ${sc.effects.length === 0 ? "is-active" : ""}">
          <button type="button" class="sound-tile-btn" data-env-clear="1">
            ${iconSvg("mute", 16)}
            <span class="title">Всё выкл.</span>
          </button>
        </div>
        ${ENV_LAYERS.map((e) => {
          const active = sc.effects.includes(e.id);
          const vol = Math.round((sc.trackVolumes[`effect:${e.id}`] ?? 1) * 100);
          return `
            <div class="sound-tile ${active ? "is-active" : ""}" title="${escapeHtml(e.description)}">
              <button type="button" class="sound-tile-btn" data-env="${e.id}">
                ${iconSvg(e.icon, 16)}
                <span class="title">${escapeHtml(e.title)}</span>
                ${e.procedural ? `<span class="tile-badge-proc">DSP</span>` : ""}
              </button>
              ${active ? `
                <div class="tile-slider-wrap">
                  <input type="range" class="range mini" data-track-vol="effect:${e.id}" min="0" max="100" value="${vol}">
                  <span>${vol}</span>
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  renderSfxPanel() {
    const el = this.root.querySelector("#sfx-panel");
    if (!el) return;
    const customSfx = this.state.customMeta.sfx || {};
    const sfxVol = Math.round((this.state.volumes.sfx ?? 0.78) * 100);

    el.innerHTML = `
      <div class="panel-head">
        <h2>${iconSvg("swords", 16)} Саундборд (One-Shot SFX)</h2>
        <span class="sub">Клавиши 1-9 · ПКМ = свой MP3</span>
      </div>

      <div class="mixer-row" style="margin-bottom: 12px;">
        <label for="sfx-bus-vol">${iconSvg("volume", 14)} Эффекты</label>
        <input type="range" id="sfx-bus-vol" class="range" data-bus-vol="sfx" min="0" max="100" value="${sfxVol}">
        <output data-bus-out="sfx">${sfxVol}</output>
      </div>

      ${SFX_CATEGORIES.map((cat) => {
        const pads = SFX_PADS.filter((p) => p.category === cat.id);
        return `
          <div class="sfx-category">
            <div class="sfx-cat-title">${escapeHtml(cat.title)}</div>
            <div class="sfx-grid">
              ${pads.map((p) => {
                const isCustom = !!customSfx[p.id];
                const isHushOn = p.id === "hush" && this.engine.hushActive;
                return `
                  <button
                    type="button"
                    class="sfx-pad ${p.id === "hush" ? "is-hush" : ""} ${isHushOn ? "is-active" : ""}"
                    data-sfx="${p.id}"
                    title="${escapeHtml(p.desc)}${isCustom ? ` (свой файл: ${customSfx[p.id].name})` : ""} - ПКМ: назначить свой файл"
                  >
                    <span class="sfx-icon">${iconSvg(p.icon, 16)}</span>
                    <span class="sfx-name">${escapeHtml(p.title)}</span>
                    ${isCustom ? `<span class="sfx-custom-dot" title="Назначен свой аудиофайл"></span>` : ""}
                    ${p.hotkey ? `<span class="kbd">${p.hotkey}</span>` : ""}
                  </button>
                `;
              }).join("")}
            </div>
          </div>
        `;
      }).join("")}
    `;
  }

  renderScenesPanel() {
    const el = this.root.querySelector("#scenes-panel");
    if (!el) return;

    const allSaved = this.state.saved;
    const campaigns = ["Все", ...new Set(allSaved.map((s) => s.campaign || "Общие сцены")), "Заготовки"];
    if (!campaigns.includes(this.activeCampaign)) this.activeCampaign = "Все";

    const visibleSaved =
      this.activeCampaign === "Заготовки"
        ? []
        : this.activeCampaign === "Все"
          ? allSaved
          : allSaved.filter((s) => (s.campaign || "Общие сцены") === this.activeCampaign);

    const showBuiltins = this.activeCampaign === "Все" || this.activeCampaign === "Заготовки";

    el.innerHTML = `
      <div class="panel-head">
        <h2>${iconSvg("bookmark", 16)} Сцены и кампании</h2>
        <div style="display:flex; gap:4px;">
          <button type="button" class="mini-icon-btn" data-action="save-scene" title="Сохранить текущую сцену">${iconSvg("plus", 15)}</button>
          <button type="button" class="mini-icon-btn" data-action="export-json" title="Экспорт сцен в JSON">${iconSvg("download", 15)}</button>
          <button type="button" class="mini-icon-btn" data-action="import-json" title="Импорт сцен из JSON">${iconSvg("upload", 15)}</button>
        </div>
      </div>

      <div class="campaign-tabs">
        ${campaigns.map((c) => `
          <button type="button" class="campaign-chip ${this.activeCampaign === c ? "is-active" : ""}" data-campaign="${escapeHtml(c)}">
            ${escapeHtml(c)}
          </button>
        `).join("")}
      </div>

      <div class="scenes-list">
        ${visibleSaved.map((p, idx) => {
          const loc = getLocation(p.location);
          const shiftKey = idx < 9 ? `⇧${idx + 1}` : "";
          return `
            <div class="scene-card">
              <button type="button" class="scene-card-main" data-load-saved="${escapeHtml(p.id)}">
                ${iconSvg(loc.icon, 17)}
                <div class="scene-card-copy">
                  <strong>${escapeHtml(p.name)}</strong>
                  <small>${escapeHtml(p.campaign || "Общие")} · ${escapeHtml(loc.shortTitle)} · ${escapeHtml(getMood(p.mood).shortTitle)} · ${p.timeOfDay === "night" ? "Ночь" : "День"}</small>
                </div>
                ${shiftKey ? `<span class="kbd" title="Shift+${idx + 1}">${shiftKey}</span>` : ""}
              </button>
              <div class="scene-card-actions">
                <button type="button" class="mini-icon-btn" data-overwrite-saved="${escapeHtml(p.id)}" title="Перезаписать текущим миксом">${iconSvg("save", 14)}</button>
                <button type="button" class="mini-icon-btn" data-edit-saved="${escapeHtml(p.id)}" title="Переименовать / кампания">${iconSvg("edit", 14)}</button>
                <button type="button" class="mini-icon-btn" data-delete-saved="${escapeHtml(p.id)}" title="Удалить сцену">${iconSvg("trash", 14)}</button>
              </div>
            </div>
          `;
        }).join("")}

        ${showBuiltins ? BUILTIN_PRESETS.map((p) => {
          const loc = getLocation(p.location);
          return `
            <div class="scene-card">
              <button type="button" class="scene-card-main" data-load-builtin="${p.id}">
                ${iconSvg(loc.icon, 17)}
                <div class="scene-card-copy">
                  <strong>${escapeHtml(p.name)}</strong>
                  <small>Заготовка · ${escapeHtml(loc.shortTitle)} · ${escapeHtml(getMood(p.mood).shortTitle)}${p.indoor ? " · В помещении" : ""}</small>
                </div>
              </button>
            </div>
          `;
        }).join("") : ""}
      </div>
    `;
  }

  renderMixerPanel() {
    const el = this.root.querySelector("#mixer-panel");
    if (!el) return;
    const v = this.state.volumes;
    const buses = [
      { id: "master", label: "Мастер", icon: "volume" },
      { id: "music", label: "Музыка", icon: "music" },
      { id: "bard", label: "Бард", icon: "guitar" },
      { id: "ambience", label: "Локация", icon: "compass" },
      { id: "weather", label: "Погода", icon: "rain" },
      { id: "effects", label: "Окружение", icon: "flame" }
    ];

    el.innerHTML = `
      <div class="panel-head">
        <h2>${iconSvg("sliders", 16)} Общий микшер</h2>
        <button type="button" class="mini-icon-btn" data-action="reset-volumes" title="Сбросить громкости по умолчанию">${iconSvg("reset", 15)}</button>
      </div>

      ${buses.map((b) => {
        const val = Math.round((v[b.id] ?? 0.5) * 100);
        return `
          <div class="mixer-row">
            <label for="bus-${b.id}">${iconSvg(b.icon, 14)} ${b.label}</label>
            <input type="range" id="bus-${b.id}" class="range" data-bus-vol="${b.id}" min="0" max="100" value="${val}">
            <output data-bus-out="${b.id}">${val}</output>
          </div>
        `;
      }).join("")}

      <div class="mixer-row" style="margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--line-soft);">
        <label for="transition-slider">${iconSvg("sliders", 14)} Кроссфейд</label>
        <input type="range" id="transition-slider" class="range" min="0.4" max="4" step="0.2" value="${this.state.transition}">
        <output id="transition-out">${this.state.transition.toFixed(1)}с</output>
      </div>

      <div style="display:flex; align-items:center; justify-content:space-between; margin-top: 10px;">
        <span style="font-size:12px; color:var(--paper-300);">Экономия заряда (без анимации)</span>
        <button type="button" class="icon-btn ${this.state.batterySaver ? "is-active" : ""}" style="height:28px; padding:0 10px; font-size:11.5px;" data-action="toggle-battery">
          ${this.state.batterySaver ? "Вкл." : "Выкл."}
        </button>
      </div>

      <div class="license-links">
        <a href="licenses/music.txt" target="_blank" rel="noreferrer">Музыка (CC BY 4.0)</a>
        <a href="licenses/bard.txt" target="_blank" rel="noreferrer">Бард (CC BY-NC-SA 2.5)</a>
        <a href="licenses/ambience.txt" target="_blank" rel="noreferrer">Атмосферы (CC0 / CC BY)</a>
        <a href="licenses/sfx.txt" target="_blank" rel="noreferrer">Саундборд (CC0)</a>
      </div>
    `;
  }

  updateMixerValues() {
    for (const [k, val] of Object.entries(this.state.volumes)) {
      const pct = Math.round(val * 100);
      const inp = this.root.querySelector(`[data-bus-vol="${k}"]`);
      const out = this.root.querySelector(`[data-bus-out="${k}"]`);
      if (inp && document.activeElement !== inp) inp.value = String(pct);
      if (out) out.textContent = String(pct);
    }
    const trMaster = this.root.querySelector("#tr-master-slider");
    if (trMaster && document.activeElement !== trMaster) {
      trMaster.value = String(Math.round(this.state.volumes.master * 100));
    }
  }

  renderModal() {
    const host = this.root.querySelector("#modal-host");
    if (!host || !this.modal) return;

    if (this.modal.type === "save" || this.modal.type === "edit") {
      const existing = this.modal.data;
      const defaultName = existing ? existing.name : formatSceneSubtitle(this.state.scene);
      const defaultCamp = existing ? existing.campaign || "Общие сцены" : this.activeCampaign !== "Все" && this.activeCampaign !== "Заготовки" ? this.activeCampaign : "Моя кампания";
      host.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-card">
            <div class="modal-head">
              <h3>${existing ? "Редактировать сцену" : "Сохранить текущую сцену"}</h3>
              <button type="button" class="mini-icon-btn" data-close-modal="1">${iconSvg("x", 17)}</button>
            </div>
            <form id="save-scene-form">
              <label class="field-label" for="m-scene-name">Название сцены</label>
              <input id="m-scene-name" class="text-input" maxlength="60" value="${escapeHtml(defaultName)}" required autofocus>
              <label class="field-label" for="m-scene-camp">Кампания / группа</label>
              <input id="m-scene-camp" class="text-input" maxlength="40" value="${escapeHtml(defaultCamp)}" placeholder="Например: Тень Странного Волшебника">
              <div class="modal-actions">
                <button type="button" class="btn-secondary" data-close-modal="1">Отмена</button>
                <button type="submit" class="btn-primary">${iconSvg("save", 15)} ${existing ? "Обновить" : "Сохранить"}</button>
              </div>
            </form>
          </div>
        </div>
      `;
      const form = host.querySelector("#save-scene-form");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = host.querySelector("#m-scene-name").value;
        const camp = host.querySelector("#m-scene-camp").value;
        this.saveSceneFromModal(name, camp, existing ? existing.id : null);
      });
      return;
    }

    if (this.modal.type === "tracks") {
      const tracks = Object.values(this.engine.getAllMusicTracks());
      const current = this.engine.getSelectedMusicTrack();
      host.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-card">
            <div class="modal-head">
              <h3>Выбор композиции и свои треки</h3>
              <button type="button" class="mini-icon-btn" data-close-modal="1">${iconSvg("x", 17)}</button>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <button type="button" class="btn-primary" data-action="upload-music">${iconSvg("upload", 15)} Загрузить свой MP3 / WAV</button>
              <button type="button" class="btn-secondary" data-action="auto-track">Автоподбор локации</button>
            </div>
            <div class="track-picker-list">
              ${tracks.map((t) => `
                <div class="track-picker-item ${current.id === t.id ? "is-selected" : ""}">
                  <button type="button" style="flex:1; text-align:left;" data-pick-track="${escapeHtml(t.id)}">
                    <strong style="display:block; font-size:13px;">${escapeHtml(t.title)}</strong>
                    <small style="color:var(--paper-500); font-size:11px;">${escapeHtml(t.composer)} · ${formatTime(t.duration)}${t.combat ? " · бой" : ""}</small>
                  </button>
                  ${t.custom ? `<button type="button" class="mini-icon-btn" data-del-custom-music="${escapeHtml(t.id)}" title="Удалить">${iconSvg("trash", 14)}</button>` : ""}
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (this.modal.type === "sfxCustom") {
      const pad = SFX_PADS.find((p) => p.id === this.modal.data);
      const custom = (this.state.customMeta.sfx || {})[pad.id];
      host.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-card">
            <div class="modal-head">
              <h3>Звук кнопки «${escapeHtml(pad.title)}»</h3>
              <button type="button" class="mini-icon-btn" data-close-modal="1">${iconSvg("x", 17)}</button>
            </div>
            <p style="font-size:13px; color:var(--paper-300); margin-top:0;">
              ${custom ? `Сейчас назначен пользовательский файл: <strong>${escapeHtml(custom.name)}</strong>` : "Сейчас используется встроенный процедурный звук Web Audio."}
            </p>
            <div class="modal-actions" style="justify-content:space-between;">
              ${custom ? `<button type="button" class="btn-secondary" data-reset-sfx="${pad.id}">${iconSvg("reset", 14)} Вернуть встроенный</button>` : `<span></span>`}
              <button type="button" class="btn-primary" data-pick-sfx-file="${pad.id}">${iconSvg("upload", 15)} Выбрать MP3 / WAV</button>
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (this.modal.type === "hotkeys") {
      const keys = [
        ["Space", "Играть / Пауза"],
        ["B", "В бой! / Выйти из боя"],
        ["M", "Выключить / вернуть звук"],
        ["F", "Плавный стоп (фейд-аут)"],
        ["N", "Следующий трек"],
        ["I", "В помещении / Снаружи"],
        ["D", "День / Ночь"],
        ["1 - 9", "Разовые SFX-эффекты"],
        ["Shift + 1..9", "Сохранённые сцены"],
        ["?", "Эта справка"]
      ];
      host.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-card">
            <div class="modal-head">
              <h3>Горячие клавиши пульта</h3>
              <button type="button" class="mini-icon-btn" data-close-modal="1">${iconSvg("x", 17)}</button>
            </div>
            <div class="hotkey-list">
              ${keys.map(([k, desc]) => `
                <div class="hotkey-item">
                  <span>${escapeHtml(desc)}</span>
                  <span class="kbd">${escapeHtml(k)}</span>
                </div>
              `).join("")}
            </div>
            <div class="modal-actions">
              <button type="button" class="btn-primary" data-close-modal="1">Понятно</button>
            </div>
          </div>
        </div>
      `;
    }
  }

  bindGlobalEvents() {
    // Клики (делегирование)
    this.root.addEventListener("click", (e) => {
      if (e.target.classList && e.target.classList.contains("modal-backdrop")) {
        this.closeModal();
        return;
      }
      const target = e.target.closest("button, [data-close-modal], #track-progress");
      if (!target) return;

      if (target.id === "track-progress") {
        const rect = target.getBoundingClientRect();
        const ratio = (e.clientX - rect.left) / Math.max(1, rect.width);
        this.engine.seekCurrentTrack(ratio);
        this.updatePlaybackTick();
        return;
      }

      if (target.dataset.closeModal) {
        this.closeModal();
        return;
      }

      if (target.id === "tr-play-btn") return this.togglePlay();
      if (target.id === "tr-fade-btn") return this.fadeStop();
      if (target.id === "tr-next-btn" || target.id === "btn-next-track") {
        this.engine.nextTrack();
        this.updatePlaybackTick();
        this.renderMusicPanel();
        return;
      }
      if (target.id === "btn-prev-track") {
        this.engine.prevTrack();
        this.updatePlaybackTick();
        this.renderMusicPanel();
        return;
      }
      if (target.id === "btn-loop-track") {
        this.updateScene({ loopTrack: !this.state.scene.loopTrack });
        this.showToast(this.state.scene.loopTrack ? "Повтор одного трека включён" : "Включена автосмена треков");
        return;
      }
      if (target.id === "btn-open-tracks" || target.dataset.action === "open-tracks") {
        this.modal = { type: "tracks" };
        this.renderModal();
        return;
      }
      if (target.id === "hdr-combat-btn") return this.toggleCombat();
      if (target.id === "hdr-indoor-btn") return this.toggleIndoor();
      if (target.id === "hdr-mute-btn" || target.id === "tr-mute-btn") return this.toggleMute();
      if (target.id === "hdr-save-btn" || target.dataset.action === "save-scene") return this.openSaveModal(null);
      if (target.id === "hdr-hotkeys-btn") {
        this.modal = { type: "hotkeys" };
        this.renderModal();
        return;
      }

      if (target.dataset.mtab) {
        this.mobileTab = target.dataset.mtab;
        this.root.querySelectorAll(".mobile-tab").forEach((b) => b.classList.toggle("is-active", b.dataset.mtab === this.mobileTab));
        this.root.querySelectorAll(".dm-col").forEach((c) => c.classList.toggle("is-mobile-active", c.dataset.col === this.mobileTab));
        return;
      }

      if (target.dataset.loc) return this.setLocation(target.dataset.loc);
      if (target.dataset.tod) return this.setTimeOfDay(target.dataset.tod);
      if (target.dataset.indoor) {
        const val = target.dataset.indoor === "true";
        if (this.state.scene.indoor !== val) this.toggleIndoor();
        return;
      }
      if (target.dataset.mood) {
        this.updateScene({ mood: target.dataset.mood, selectedTrackId: null }, { exitCombat: target.dataset.mood !== "tense" });
        return;
      }
      if (target.dataset.intensity !== undefined) {
        const lvl = Number(target.dataset.intensity);
        this.updateScene({ intensity: lvl, selectedTrackId: null }, { exitCombat: lvl < 3 });
        return;
      }

      if (target.dataset.toggle === "music") {
        this.updateScene({ musicEnabled: !this.state.scene.musicEnabled, bardEnabled: false });
        return;
      }
      if (target.dataset.toggle === "bard") {
        const next = !this.state.scene.bardEnabled;
        this.updateScene({ bardEnabled: next, musicEnabled: !next });
        return;
      }
      if (target.dataset.bardStyle) {
        this.updateScene({ bardStyle: target.dataset.bardStyle, bardEnabled: true, musicEnabled: false });
        this.showToast(target.dataset.bardStyle === "lute" ? "Бард: спокойная лютня и флейта" : "Бард: весёлые песни таверны");
        return;
      }
      if (target.dataset.toggle === "ambience") {
        this.updateScene({ ambienceEnabled: !this.state.scene.ambienceEnabled });
        return;
      }

      if (target.dataset.weatherClear) {
        this.updateScene({ weather: [] });
        return;
      }
      if (target.dataset.weather) {
        const id = target.dataset.weather;
        const has = this.state.scene.weather.includes(id);
        this.updateScene({ weather: has ? this.state.scene.weather.filter((x) => x !== id) : [...this.state.scene.weather, id] });
        return;
      }

      if (target.dataset.envClear) {
        this.updateScene({ effects: [], nightAuto: false });
        return;
      }
      if (target.dataset.env) {
        const id = target.dataset.env;
        const has = this.state.scene.effects.includes(id);
        this.updateScene({
          nightAuto: id === "crickets" || id === "birds" ? false : this.state.scene.nightAuto,
          effects: has ? this.state.scene.effects.filter((x) => x !== id) : [...this.state.scene.effects, id]
        });
        return;
      }

      if (target.dataset.sfx) {
        this.fireSfx(target.dataset.sfx, target);
        return;
      }

      if (target.dataset.campaign) {
        this.activeCampaign = target.dataset.campaign;
        this.renderScenesPanel();
        return;
      }

      if (target.dataset.loadSaved) {
        const found = this.state.saved.find((s) => s.id === target.dataset.loadSaved);
        if (found) this.loadPreset(found);
        return;
      }
      if (target.dataset.loadBuiltin) {
        const found = BUILTIN_PRESETS.find((s) => s.id === target.dataset.loadBuiltin);
        if (found) this.loadPreset(found);
        return;
      }
      if (target.dataset.overwriteSaved) {
        this.overwriteSceneQuick(target.dataset.overwriteSaved);
        return;
      }
      if (target.dataset.editSaved) {
        const found = this.state.saved.find((s) => s.id === target.dataset.editSaved);
        if (found) this.openSaveModal(found);
        return;
      }
      if (target.dataset.deleteSaved) {
        this.deleteSavedScene(target.dataset.deleteSaved);
        return;
      }

      if (target.dataset.action === "export-json") return this.exportPresets();
      if (target.dataset.action === "import-json") {
        this.root.querySelector("#import-json-input").click();
        return;
      }
      if (target.dataset.action === "reset-volumes") {
        this.updateVolumes({ ...DEFAULT_VOLUMES });
        this.state.transition = 1.6;
        this.engine.setTransition(1.6);
        this.persist();
        this.renderMixerPanel();
        this.showToast("Громкости сброшены");
        return;
      }
      if (target.dataset.action === "toggle-battery") {
        this.state.batterySaver = !this.state.batterySaver;
        this.persist();
        this.renderMixerPanel();
        this.syncDynamicUI();
        return;
      }
      if (target.dataset.action === "upload-music") {
        this.root.querySelector("#custom-music-input").click();
        return;
      }
      if (target.dataset.action === "auto-track") {
        this.updateScene({ selectedTrackId: null, musicEnabled: true, bardEnabled: false });
        this.closeModal();
        this.showToast("Включён автоподбор композиций локации");
        return;
      }
      if (target.dataset.pickTrack) {
        this.updateScene({ selectedTrackId: target.dataset.pickTrack, musicEnabled: true, bardEnabled: false });
        this.engine.selectManualTrack(target.dataset.pickTrack);
        this.closeModal();
        this.showToast("Композиция выбрана");
        return;
      }
      if (target.dataset.delCustomMusic) {
        this.removeCustomMusicTrack(target.dataset.delCustomMusic);
        return;
      }
      if (target.dataset.pickSfxFile) {
        this._pendingSfxTargetPad = target.dataset.pickSfxFile;
        this.root.querySelector("#custom-sfx-input").click();
        return;
      }
      if (target.dataset.resetSfx) {
        this.resetCustomSfx(target.dataset.resetSfx);
        this.closeModal();
        return;
      }
    });

    // ПКМ по кнопке SFX открывает назначение своего MP3/WAV
    this.root.addEventListener("contextmenu", (e) => {
      const padBtn = e.target.closest("[data-sfx]");
      if (!padBtn) return;
      e.preventDefault();
      this.modal = { type: "sfxCustom", data: padBtn.dataset.sfx };
      this.renderModal();
    });

    // Ползунки громкости (live input)
    this.root.addEventListener("input", (e) => {
      const inp = e.target;
      if (inp.dataset.busVol) {
        const key = inp.dataset.busVol;
        const val = Number(inp.value) / 100;
        this.updateVolumes({ [key]: val });
        if (key === "master") this.syncHeaderAndTransport();
        return;
      }
      if (inp.id === "tr-master-slider") {
        this.updateVolumes({ master: Number(inp.value) / 100 });
        this.syncHeaderAndTransport();
        return;
      }
      if (inp.id === "transition-slider") {
        const sec = Number(inp.value);
        this.state.transition = sec;
        this.engine.setTransition(sec);
        this.persist();
        const out = this.root.querySelector("#transition-out");
        if (out) out.textContent = `${sec.toFixed(1)}с`;
        return;
      }
      if (inp.dataset.trackVol) {
        const key = inp.dataset.trackVol;
        const val = Number(inp.value) / 100;
        const nextVols = { ...this.state.scene.trackVolumes, [key]: val };
        this.state.scene.trackVolumes = nextVols;
        this.engine.scene.trackVolumes = { ...nextVols };
        this.engine.applyPairTrims();
        this.persist();
        const label = inp.nextElementSibling;
        if (label) label.textContent = inp.classList.contains("mini") && label.textContent.endsWith("%") ? `${inp.value}%` : `${inp.value}`;
      }
    });

    // Файловые загрузчики + Drag-and-Drop аудиофайлов прямо в окно
    this.root.querySelector("#import-json-input").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (file) this.importPresetsFile(file);
      e.target.value = "";
    });

    const shell = this.root.querySelector("#app-shell");
    window.addEventListener("dragover", (e) => {
      e.preventDefault();
      if (shell) shell.classList.add("is-dragover");
    });
    window.addEventListener("dragleave", (e) => {
      if (e.relatedTarget === null && shell) shell.classList.remove("is-dragover");
    });
    window.addEventListener("drop", (e) => {
      e.preventDefault();
      if (shell) shell.classList.remove("is-dragover");
      const files = Array.from(e.dataTransfer?.files || []);
      if (!files.length) return;
      const sfxPad = e.target.closest?.("[data-sfx]");
      if (sfxPad && files[0]) {
        this.handleCustomSfxUpload(sfxPad.dataset.sfx, files[0]);
      } else {
        this.handleCustomMusicUpload(files);
      }
    });

    this.root.querySelector("#custom-music-input").addEventListener("change", (e) => {
      const files = Array.from(e.target.files || []);
      if (files.length) this.handleCustomMusicUpload(files);
      e.target.value = "";
    });

    this.root.querySelector("#custom-sfx-input").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (file && this._pendingSfxTargetPad) {
        this.handleCustomSfxUpload(this._pendingSfxTargetPad, file);
        this.closeModal();
      }
      e.target.value = "";
    });

    // Горячие клавиши мастера
    window.addEventListener("keydown", (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === "Escape" && this.modal) {
        this.closeModal();
        return;
      }
      if (this.modal) return;

      if (e.code === "Space") {
        e.preventDefault();
        this.togglePlay();
        return;
      }
      if (e.key === "?" || (e.shiftKey && e.key === "/")) {
        e.preventDefault();
        this.modal = { type: "hotkeys" };
        this.renderModal();
        return;
      }
      const code = e.code;
      if (code === "KeyB") return this.toggleCombat();
      if (code === "KeyM") return this.toggleMute();
      if (code === "KeyF") return this.fadeStop();
      if (code === "KeyN") {
        this.engine.nextTrack();
        this.updatePlaybackTick();
        this.renderMusicPanel();
        return;
      }
      if (code === "KeyI") return this.toggleIndoor();
      if (code === "KeyD") return this.setTimeOfDay(this.state.scene.timeOfDay === "day" ? "night" : "day");

      // Цифры 1..9 - SFX, Shift+1..9 - сохранённые сцены
      if (/^Digit[1-9]$/.test(code)) {
        const num = Number(code.slice(5));
        if (e.shiftKey) {
          const preset = this.state.saved[num - 1];
          if (preset) this.loadPreset(preset);
        } else {
          const pad = SFX_PADS.find((p) => p.hotkey === String(num));
          if (pad) this.fireSfx(pad.id);
        }
      }
    });
  }
}

const app = new OmniBardApp(document.getElementById("root"));
app.init();
