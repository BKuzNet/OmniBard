// OmniBard 2.3 - Чистый двухдековый аудиодвижок (только реальные аудиозаписи, без синтезаторов)

import {
  BARD_LUTE_TRACKS,
  BARD_TRACKS,
  DEFAULT_SCENE,
  DEFAULT_VOLUMES,
  ENV_LAYERS,
  MUSIC_TRACKS,
  WEATHER_LAYERS,
  getAtmosphereMultiplier,
  getLocation,
  getMusicQueueIds,
  resolveAmbiencePath
} from "./catalog.js";

const clamp01 = (v) => Math.max(0, Math.min(1, v));

function shuffleArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export class AudioEngine {
  constructor() {
    this.scene = { ...DEFAULT_SCENE, weather: [], effects: [], trackVolumes: {} };
    this.volumes = { ...DEFAULT_VOLUMES };
    this.transitionSeconds = 1.6;
    this.playing = false;
    this.initialized = false;
    this.directMode = false;
    this.directMaster = 0;
    this.masterFadeFrame = null;
    this.operation = 0;
    this.pauseTimer = null;
    this.errorListener = null;

    // Web Audio nodes
    this.context = null;
    this.master = null;
    this.musicBus = null;
    this.bardBus = null;
    this.ambienceBus = null;
    this.weatherBus = null;
    this.weatherIndoorFilter = null;
    this.effectsBus = null;
    this.analyser = null;

    // A/B Deck pairs (100% реальные аудиозаписи)
    this.music = null;
    this.bard = null;
    this.ambience = null;
    this.weather = {};
    this.effects = {};

    // Music & Bard playlists
    this.musicQueue = [];
    this.musicQueueKey = "";
    this.musicIndex = 0;
    this.bardStyleLoaded = "tavern";
    this.bardOrder = shuffleArray(BARD_TRACKS);
    this.bardIndex = 0;

    // Пользовательские треки (загруженные файлы/папки)
    this.customMusic = {};
    this.customBard = {};
  }

  setErrorListener(fn) {
    this.errorListener = fn;
  }

  reportError(msg) {
    if (this.errorListener) this.errorListener(msg);
  }

  isWebAudioFullMode() {
    return window.location.protocol !== "file:";
  }

  registerCustomMusic(meta, blobUrl) {
    this.customMusic[meta.id] = {
      id: meta.id,
      title: meta.title,
      composer: meta.composer || "Свой трек",
      src: blobUrl,
      duration: meta.duration || 180,
      custom: true
    };
  }

  removeCustomMusic(id) {
    const item = this.customMusic[id];
    if (item && item.src && item.src.startsWith("blob:")) URL.revokeObjectURL(item.src);
    delete this.customMusic[id];
  }

  registerCustomBard(meta, blobUrl) {
    this.customBard[meta.id] = {
      id: meta.id,
      title: meta.title,
      composer: meta.composer || "Свой бард",
      src: blobUrl,
      duration: meta.duration || 180,
      custom: true
    };
  }

  removeCustomBard(id) {
    const item = this.customBard[id];
    if (item && item.src && item.src.startsWith("blob:")) URL.revokeObjectURL(item.src);
    delete this.customBard[id];
    this.bardOrder = shuffleArray(this.getBardPool());
    this.bardIndex = 0;
  }

  getAllMusicTracks() {
    return { ...MUSIC_TRACKS, ...this.customMusic };
  }

  getTrackById(id) {
    return this.customMusic[id] || MUSIC_TRACKS[id] || null;
  }

  getBardPool() {
    const base = this.scene.bardStyle === "lute" ? BARD_LUTE_TRACKS : BARD_TRACKS;
    return [...base, ...Object.values(this.customBard)];
  }

  ensureMusicQueue(forceRebuild = false) {
    const slot = this.scene.intensity >= 3 ? "combat" : this.scene.mood;
    const key = `${this.scene.location}:${slot}`;
    if (forceRebuild || this.musicQueueKey !== key || this.musicQueue.length === 0) {
      const ids = getMusicQueueIds(this.scene, Object.keys(this.customMusic));
      const head = shuffleArray(ids.slice(0, Math.min(3, ids.length)));
      const tail = shuffleArray(ids.slice(Math.min(3, ids.length)));
      this.musicQueue = [...head, ...tail];
      this.musicQueueKey = key;
      this.musicIndex = 0;
    }
  }

  getSelectedMusicTrack() {
    if (this.scene.selectedTrackId) {
      const manual = this.getTrackById(this.scene.selectedTrackId);
      if (manual) return manual;
    }
    this.ensureMusicQueue();
    const id = this.musicQueue[this.musicIndex] || "wilds";
    return this.getTrackById(id) || MUSIC_TRACKS.wilds;
  }

  getSelectedBardTrack() {
    const style = this.scene.bardStyle || "tavern";
    if (!this.bardOrder || this.bardOrder.length === 0 || this.bardStyleLoaded !== style) {
      this.bardStyleLoaded = style;
      this.bardOrder = shuffleArray(this.getBardPool());
      this.bardIndex = 0;
    }
    return this.bardOrder[this.bardIndex] || BARD_TRACKS[0];
  }

  nextTrack() {
    if (this.scene.bardEnabled) {
      this.advanceBardTrack();
      return;
    }
    if (this.scene.selectedTrackId) this.scene.selectedTrackId = null;
    this.ensureMusicQueue();
    this.musicIndex = (this.musicIndex + 1) % Math.max(1, this.musicQueue.length);
    if (this.initialized && this.scene.musicEnabled) {
      const t = this.getSelectedMusicTrack();
      this.transitionDeck(this.music, t.id, t.src).catch((err) => {
        this.reportError(err instanceof Error ? err.message : "Ошибка смены композиции.");
      });
    }
  }

  prevTrack() {
    if (this.scene.bardEnabled) {
      this.bardIndex = (this.bardIndex - 1 + this.bardOrder.length) % this.bardOrder.length;
      if (this.initialized && this.playing) {
        const t = this.getSelectedBardTrack();
        this.transitionDeck(this.bard, t.id, t.src).catch(() => {});
      }
      return;
    }
    if (this.scene.selectedTrackId) this.scene.selectedTrackId = null;
    this.ensureMusicQueue();
    this.musicIndex = (this.musicIndex - 1 + this.musicQueue.length) % Math.max(1, this.musicQueue.length);
    if (this.initialized && this.scene.musicEnabled) {
      const t = this.getSelectedMusicTrack();
      this.transitionDeck(this.music, t.id, t.src).catch(() => {});
    }
  }

  selectManualTrack(trackId) {
    this.scene.selectedTrackId = trackId;
    if (this.initialized && this.scene.musicEnabled) {
      const t = this.getSelectedMusicTrack();
      this.transitionDeck(this.music, t.id, t.src).catch(() => {});
    }
  }

  seekCurrentTrack(ratio) {
    const pair = this.scene.bardEnabled ? this.bard : this.music;
    if (!pair) return;
    const deck = pair.decks[pair.active];
    if (!deck || !deck.element || !Number.isFinite(deck.element.duration) || deck.element.duration <= 0) return;
    deck.element.currentTime = clamp01(ratio) * deck.element.duration;
  }

  advanceMusicTrack() {
    if (!this.music || !this.playing || !this.scene.musicEnabled) return;
    if (this.scene.loopTrack) {
      const deck = this.music.decks[this.music.active];
      if (deck) {
        deck.element.currentTime = 0;
        deck.element.play().catch(() => {});
      }
      return;
    }
    if (this.scene.selectedTrackId) this.scene.selectedTrackId = null;
    this.ensureMusicQueue();
    this.musicIndex++;
    if (this.musicIndex >= this.musicQueue.length) {
      this.ensureMusicQueue(true);
    }
    const t = this.getSelectedMusicTrack();
    this.transitionDeck(this.music, t.id, t.src).catch((err) => {
      this.reportError(err instanceof Error ? err.message : "Ошибка перехода к следующему треку.");
    });
  }

  advanceBardTrack() {
    if (!this.bard || !this.playing || !this.scene.bardEnabled) return;
    this.bardIndex++;
    if (this.bardIndex >= this.bardOrder.length) {
      this.bardIndex = 0;
      this.bardOrder = shuffleArray(this.getBardPool());
    }
    const t = this.getSelectedBardTrack();
    this.transitionDeck(this.bard, t.id, t.src).catch((err) => {
      this.reportError(err instanceof Error ? err.message : "Ошибка смены песни барда.");
    });
  }

  getPairs() {
    return [
      this.music,
      this.bard,
      this.ambience,
      ...WEATHER_LAYERS.map((w) => this.weather[w.id]),
      ...ENV_LAYERS.map((e) => this.effects[e.id])
    ].filter(Boolean);
  }

  getActivePairs() {
    return this.getPairs().filter((p) => {
      if (p.kind === "music") return this.scene.musicEnabled;
      if (p.kind === "bard") return this.scene.bardEnabled;
      if (p.kind === "ambience") return this.scene.ambienceEnabled;
      if (p.kind === "weather") return this.scene.weather.includes(p.id);
      if (p.kind === "effect") return this.scene.effects.includes(p.id);
      return false;
    });
  }

  getPairKey(pair) {
    if (pair.kind === "music") return `music:${this.getSelectedMusicTrack().id}`;
    if (pair.kind === "bard") return `bard:${this.getSelectedBardTrack().id}`;
    if (pair.kind === "ambience") return `location:${this.scene.location}`;
    return `${pair.kind}:${pair.id}`;
  }

  getTrackVolume(key) {
    const v = this.scene.trackVolumes[key];
    return typeof v === "number" ? clamp01(v) : 1;
  }

  getPairTrim(pair) {
    const key = this.getPairKey(pair);
    const userTrim = this.getTrackVolume(key);
    const mult =
      pair.kind === "ambience" || pair.kind === "effect"
        ? getAtmosphereMultiplier(this.scene, pair.kind, pair.kind === "effect" ? pair.id : undefined)
        : 1;
    // Дождь за окном уже записан из помещения, его не нужно душить фильтром
    const indoorFallback =
      this.directMode && this.scene.indoor && pair.kind === "weather" && pair.id !== "rainWindow" ? 0.45 : 1;
    return clamp01(userTrim * mult * indoorFallback);
  }

  applyPairTrims() {
    for (const p of this.getPairs()) {
      if (p.output && this.context) {
        this.ramp(p.output.gain, this.getPairTrim(p), 0.08);
      }
    }
    this.applyDirectVolumes();
  }

  applyIndoorFilter() {
    if (!this.weatherIndoorFilter || !this.context) return;
    const onlyWindowRain = this.scene.weather.length === 1 && this.scene.weather[0] === "rainWindow";
    const targetFreq = this.scene.indoor && !onlyWindowRain ? 640 : 20000;
    const now = this.context.currentTime;
    this.weatherIndoorFilter.frequency.cancelScheduledValues(now);
    this.weatherIndoorFilter.frequency.setValueAtTime(this.weatherIndoorFilter.frequency.value, now);
    this.weatherIndoorFilter.frequency.exponentialRampToValueAtTime(targetFreq, now + 0.55);

    const busTarget = this.volumes.weather * (this.scene.indoor && !onlyWindowRain ? 0.78 : 1.0);
    if (this.weatherBus) {
      this.ramp(this.weatherBus.gain, busTarget, 0.35);
    }
  }

  applyDirectVolumes() {
    if (!this.directMode) return;
    for (const p of this.getPairs()) {
      const busVol =
        p.kind === "music" ? this.volumes.music :
        p.kind === "bard" ? this.volumes.bard :
        p.kind === "ambience" ? this.volumes.ambience :
        p.kind === "weather" ? this.volumes.weather :
        this.volumes.effects;
      const trim = this.getPairTrim(p);
      p.decks.forEach((d) => {
        d.element.volume = clamp01(d.level * busVol * trim * this.directMaster);
      });
    }
  }

  createDeck(kind, outputNode) {
    const el = new Audio();
    el.preload = "auto";
    el.loop = kind !== "bard" && kind !== "music";
    if (kind === "bard") {
      el.addEventListener("ended", () => {
        if (this.bard && this.bard.decks[this.bard.active].element === el) {
          this.advanceBardTrack();
        }
      });
    }
    if (kind === "music") {
      el.addEventListener("ended", () => {
        if (this.music && this.music.decks[this.music.active].element === el) {
          this.advanceMusicTrack();
        }
      });
    }

    let source, gain;
    if (!this.directMode && this.context && outputNode) {
      source = this.context.createMediaElementSource(el);
      gain = this.context.createGain();
      gain.gain.value = 0;
      source.connect(gain);
      gain.connect(outputNode);
    }

    el.addEventListener("error", () => {
      if (this.playing && el.currentSrc) {
        const label =
          kind === "music" ? "композицию" :
          kind === "bard" ? "песню барда" :
          kind === "ambience" ? "атмосферу" :
          kind === "weather" ? "погоду" : "дополнительный звук";
        this.reportError(`Не удалось загрузить ${label}. Проверьте аудиофайлы.`);
      }
    });

    return { element: el, source, gain, trackId: "", level: 0, fadeFrame: null };
  }

  createPair(kind, id, bus) {
    let output;
    if (!this.directMode && this.context && bus) {
      output = this.context.createGain();
      output.gain.value = 1;
      output.connect(bus);
    }
    return {
      kind,
      id,
      output,
      decks: [this.createDeck(kind, output), this.createDeck(kind, output)],
      active: 0,
      sequence: 0,
      stopTimer: null
    };
  }

  ensureGraph() {
    if (this.initialized) return;
    this.directMode = !this.isWebAudioFullMode();

    if (this.directMode) {
      this.music = this.createPair("music", "music");
      this.bard = this.createPair("bard", "bard");
      this.ambience = this.createPair("ambience", "ambience");
      for (const w of WEATHER_LAYERS) this.weather[w.id] = this.createPair("weather", w.id);
      for (const e of ENV_LAYERS) this.effects[e.id] = this.createPair("effect", e.id);
      this.initialized = true;
      this.applyDirectVolumes();
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) throw new Error("Web Audio API не поддерживается этим браузером.");

    const ctx = new AudioCtx();
    const master = ctx.createGain();
    const musicBus = ctx.createGain();
    const bardBus = ctx.createGain();
    const ambienceBus = ctx.createGain();
    const weatherBus = ctx.createGain();
    const weatherIndoorFilter = ctx.createBiquadFilter();
    const effectsBus = ctx.createGain();
    const analyser = ctx.createAnalyser();

    analyser.fftSize = 512;
    analyser.smoothingTimeConstant = 0.82;

    master.gain.value = 0;
    musicBus.gain.value = this.volumes.music;
    bardBus.gain.value = this.volumes.bard;
    ambienceBus.gain.value = this.volumes.ambience;
    weatherBus.gain.value = this.volumes.weather;
    effectsBus.gain.value = this.volumes.effects;

    weatherIndoorFilter.type = "lowpass";
    weatherIndoorFilter.frequency.value = this.scene.indoor ? 640 : 20000;
    weatherIndoorFilter.Q.value = 0.7;

    musicBus.connect(master);
    bardBus.connect(master);
    ambienceBus.connect(master);
    weatherIndoorFilter.connect(weatherBus);
    weatherBus.connect(master);
    effectsBus.connect(master);

    master.connect(analyser);
    analyser.connect(ctx.destination);

    this.context = ctx;
    this.master = master;
    this.musicBus = musicBus;
    this.bardBus = bardBus;
    this.ambienceBus = ambienceBus;
    this.weatherBus = weatherBus;
    this.weatherIndoorFilter = weatherIndoorFilter;
    this.effectsBus = effectsBus;
    this.analyser = analyser;

    this.music = this.createPair("music", "music", musicBus);
    this.bard = this.createPair("bard", "bard", bardBus);
    this.ambience = this.createPair("ambience", "ambience", ambienceBus);
    for (const w of WEATHER_LAYERS) this.weather[w.id] = this.createPair("weather", w.id, weatherIndoorFilter);
    for (const e of ENV_LAYERS) this.effects[e.id] = this.createPair("effect", e.id, effectsBus);

    this.initialized = true;
    this.applyPairTrims();
    this.applyIndoorFilter();
  }

  ramp(param, target, seconds) {
    if (!this.context) return;
    const now = this.context.currentTime;
    param.cancelScheduledValues(now);
    param.setValueAtTime(param.value, now);
    param.linearRampToValueAtTime(target, now + Math.max(0.01, seconds));
  }

  setDeckLevel(deck, level) {
    if (deck.fadeFrame) cancelAnimationFrame(deck.fadeFrame);
    deck.fadeFrame = null;
    deck.level = clamp01(level);
    if (deck.gain && this.context) {
      const now = this.context.currentTime;
      deck.gain.gain.cancelScheduledValues(now);
      deck.gain.gain.value = deck.level;
    }
    this.applyDirectVolumes();
  }

  fadeDeck(deck, target, seconds) {
    target = clamp01(target);
    if (!this.directMode && deck.gain) {
      deck.level = target;
      this.ramp(deck.gain.gain, target, seconds);
      return;
    }
    if (deck.fadeFrame) cancelAnimationFrame(deck.fadeFrame);
    const startVal = deck.level;
    const startT = performance.now();
    const dur = Math.max(10, seconds * 1000);
    const step = (now) => {
      const p = Math.min(1, (now - startT) / dur);
      deck.level = startVal + (target - startVal) * p;
      this.applyDirectVolumes();
      if (p < 1) deck.fadeFrame = requestAnimationFrame(step);
      else deck.fadeFrame = null;
    };
    deck.fadeFrame = requestAnimationFrame(step);
  }

  fadeMaster(target, seconds) {
    if (!this.directMode && this.master) {
      this.ramp(this.master.gain, target, seconds);
      return;
    }
    if (this.masterFadeFrame) cancelAnimationFrame(this.masterFadeFrame);
    const startVal = this.directMaster;
    const startT = performance.now();
    const dur = Math.max(10, seconds * 1000);
    const step = (now) => {
      const p = Math.min(1, (now - startT) / dur);
      this.directMaster = startVal + (target - startVal) * p;
      this.applyDirectVolumes();
      if (p < 1) this.masterFadeFrame = requestAnimationFrame(step);
      else this.masterFadeFrame = null;
    };
    this.masterFadeFrame = requestAnimationFrame(step);
  }

  setMedia(deck, trackId, src) {
    if (deck.trackId === trackId && deck.element.src) return;
    deck.element.pause();
    deck.trackId = trackId;
    deck.element.src = src;
    deck.element.load();
  }

  async transitionDeck(pair, trackId, src) {
    const current = pair.decks[pair.active];
    if (current.trackId === trackId) {
      const seq = ++pair.sequence;
      if (pair.stopTimer) clearTimeout(pair.stopTimer);
      pair.decks.forEach((d, i) => {
        if (i !== pair.active) {
          d.element.pause();
          this.setDeckLevel(d, 0);
        }
      });
      if (!this.playing) {
        current.element.pause();
        this.setDeckLevel(current, 1);
        return;
      }
      try {
        await current.element.play();
        if (seq !== pair.sequence) return;
        if (!this.playing) {
          current.element.pause();
          return;
        }
        this.fadeDeck(current, 1, this.transitionSeconds);
      } catch (err) {
        if (seq !== pair.sequence) return;
        current.element.pause();
        this.setDeckLevel(current, 0);
        throw err;
      }
      return;
    }

    const seq = ++pair.sequence;
    if (pair.stopTimer) clearTimeout(pair.stopTimer);
    const prevIdx = pair.active;
    const nextIdx = current.trackId ? 1 - pair.active : pair.active;
    const next = pair.decks[nextIdx];

    this.setMedia(next, trackId, src);
    pair.active = nextIdx;
    this.setDeckLevel(next, 0);

    if (!this.playing) {
      pair.decks.forEach((d, i) => {
        if (i !== nextIdx) {
          d.element.pause();
          this.setDeckLevel(d, 0);
        }
      });
      this.setDeckLevel(next, 1);
      return;
    }

    try {
      await next.element.play();
      if (seq !== pair.sequence) return;
      if (!this.playing) {
        next.element.pause();
        return;
      }
      this.fadeDeck(next, 1, this.transitionSeconds);
      if (nextIdx !== prevIdx) {
        this.fadeDeck(current, 0, this.transitionSeconds);
        pair.stopTimer = setTimeout(() => {
          if (seq === pair.sequence) {
            current.element.pause();
            this.setDeckLevel(current, 0);
          }
        }, this.transitionSeconds * 1000 + 120);
      }
    } catch (err) {
      if (seq !== pair.sequence) return;
      next.element.pause();
      this.setDeckLevel(next, 0);
      if (nextIdx !== prevIdx) {
        pair.active = prevIdx;
        this.setDeckLevel(current, 1);
      }
      throw err;
    }
  }

  async stopDeck(pair) {
    const seq = ++pair.sequence;
    if (pair.stopTimer) clearTimeout(pair.stopTimer);
    if (!this.playing) {
      pair.decks.forEach((d) => {
        d.element.pause();
        this.setDeckLevel(d, 0);
      });
      return;
    }
    pair.decks.forEach((d) => this.fadeDeck(d, 0, this.transitionSeconds));
    pair.stopTimer = setTimeout(() => {
      if (seq === pair.sequence) {
        pair.decks.forEach((d) => {
          d.element.pause();
          this.setDeckLevel(d, 0);
        });
      }
    }, this.transitionSeconds * 1000 + 120);
  }

  async syncScene() {
    if (!this.initialized || !this.music || !this.bard || !this.ambience) return;
    const musicTrack = this.getSelectedMusicTrack();
    const bardTrack = this.getSelectedBardTrack();
    const loc = getLocation(this.scene.location);
    const ambSrc = resolveAmbiencePath(loc.ambience, loc.id, this.scene);

    this.applyPairTrims();
    this.applyIndoorFilter();

    const ops = [
      this.scene.musicEnabled
        ? this.transitionDeck(this.music, musicTrack.id, musicTrack.src)
        : this.stopDeck(this.music),
      this.scene.bardEnabled
        ? this.transitionDeck(this.bard, bardTrack.id, bardTrack.src)
        : this.stopDeck(this.bard),
      this.scene.ambienceEnabled
        ? this.transitionDeck(this.ambience, ambSrc, ambSrc)
        : this.stopDeck(this.ambience)
    ];

    for (const w of WEATHER_LAYERS) {
      const pair = this.weather[w.id];
      const src = resolveAmbiencePath(w.src, w.id, this.scene);
      ops.push(
        this.scene.weather.includes(w.id)
          ? this.transitionDeck(pair, src, src)
          : this.stopDeck(pair)
      );
    }

    for (const e of ENV_LAYERS) {
      const pair = this.effects[e.id];
      const src = resolveAmbiencePath(e.src, e.id, this.scene);
      ops.push(
        this.scene.effects.includes(e.id)
          ? this.transitionDeck(pair, src, src)
          : this.stopDeck(pair)
      );
    }

    await Promise.all(ops);
  }

  async start() {
    const op = ++this.operation;
    if (this.pauseTimer) clearTimeout(this.pauseTimer);
    this.playing = true;
    try {
      this.ensureGraph();
      if (this.context && this.context.state === "suspended") {
        await this.context.resume();
      }
      if (op !== this.operation) return;
      await this.syncScene();
      if (op !== this.operation || !this.playing) return;

      const activeEls = this.getActivePairs().map((p) => p.decks[p.active].element);
      await Promise.all(activeEls.map((el) => el.play()));
      this.fadeMaster(this.volumes.master, Math.min(0.8, this.transitionSeconds));
    } catch (err) {
      if (op !== this.operation) return;
      this.playing = false;
      this.getPairs().forEach((p) => p.decks.forEach((d) => d.element.pause()));
      this.fadeMaster(0, 0.1);
      const msg =
        err instanceof DOMException && err.name === "NotAllowedError"
          ? "Браузер заблокировал автозапуск звука. Нажмите «Играть» ещё раз."
          : err instanceof Error
            ? err.message
            : "Не удалось запустить аудио.";
      this.reportError(msg);
      throw err;
    }
  }

  pause(fadeSec = 0.45) {
    this.playing = false;
    const op = ++this.operation;
    if (!this.initialized) return;
    this.fadeMaster(0, fadeSec);
    if (this.pauseTimer) clearTimeout(this.pauseTimer);
    this.pauseTimer = setTimeout(() => {
      if (op !== this.operation || this.playing) return;
      this.getPairs().forEach((p) => p.decks.forEach((d) => d.element.pause()));
    }, fadeSec * 1000 + 50);
  }

  setScene(nextScene) {
    const prevSlot = this.scene.intensity >= 3 ? "combat" : this.scene.mood;
    const nextSlot = nextScene.intensity >= 3 ? "combat" : nextScene.mood;
    const locationChanged = this.scene.location !== nextScene.location;
    const slotChanged = prevSlot !== nextSlot;

    if ((nextScene.bardEnabled && !this.scene.bardEnabled) || nextScene.bardStyle !== this.scene.bardStyle) {
      this.bardStyleLoaded = nextScene.bardStyle || "tavern";
      this.bardOrder = shuffleArray(
        nextScene.bardStyle === "lute"
          ? [...BARD_LUTE_TRACKS, ...Object.values(this.customBard)]
          : [...BARD_TRACKS, ...Object.values(this.customBard)]
      );
      this.bardIndex = 0;
    }

    this.scene = {
      ...nextScene,
      weather: [...nextScene.weather],
      effects: [...nextScene.effects],
      trackVolumes: { ...nextScene.trackVolumes }
    };

    if (locationChanged || slotChanged) {
      if (!nextScene.selectedTrackId) {
        this.ensureMusicQueue(true);
      }
    }

    if (this.initialized) {
      this.syncScene().catch((err) => {
        this.reportError(err instanceof Error ? err.message : "Ошибка смены аудиосцены.");
      });
    }
  }

  setVolumes(vols) {
    this.volumes = {
      music: clamp01(vols.music),
      bard: clamp01(vols.bard),
      ambience: clamp01(vols.ambience),
      weather: clamp01(vols.weather),
      effects: clamp01(vols.effects),
      master: clamp01(vols.master)
    };
    if (!this.initialized) return;
    if (this.directMode) {
      if (this.playing) this.directMaster = this.volumes.master;
      this.applyDirectVolumes();
      return;
    }
    this.ramp(this.musicBus.gain, this.volumes.music, 0.06);
    this.ramp(this.bardBus.gain, this.volumes.bard, 0.06);
    this.ramp(this.ambienceBus.gain, this.volumes.ambience, 0.06);
    this.applyIndoorFilter();
    this.ramp(this.effectsBus.gain, this.volumes.effects, 0.06);
    if (this.playing) {
      this.ramp(this.master.gain, this.volumes.master, 0.06);
    }
  }

  setTransition(sec) {
    this.transitionSeconds = Math.max(0.4, Math.min(4, sec));
  }

  getSnapshot() {
    const track = this.getSelectedMusicTrack();
    const mDeck = this.music?.decks[this.music.active];
    const mEl = mDeck?.trackId === track.id ? mDeck.element : null;
    const mCur = mEl && Number.isFinite(mEl.currentTime) ? mEl.currentTime : 0;
    const mDur = mEl && Number.isFinite(mEl.duration) && mEl.duration > 0 ? mEl.duration : track.duration;

    const bardTrack = this.getSelectedBardTrack();
    const bDeck = this.bard?.decks[this.bard.active];
    const bEl = bDeck?.trackId === bardTrack.id ? bDeck.element : null;
    const bCur = bEl && Number.isFinite(bEl.currentTime) ? bEl.currentTime : 0;
    const bDur = bEl && Number.isFinite(bEl.duration) && bEl.duration > 0 ? bEl.duration : bardTrack.duration;

    return {
      track,
      currentTime: mCur,
      duration: mDur,
      playing: this.playing,
      directMode: this.directMode,
      buffering: this.playing && this.scene.musicEnabled && !!mEl && mEl.readyState < 3,
      bardTrack,
      bardCurrentTime: bCur,
      bardDuration: bDur,
      bardBuffering: this.playing && this.scene.bardEnabled && !!bEl && bEl.readyState < 3
    };
  }

  getFrequencyData(targetArray) {
    if (!this.analyser || !this.playing) {
      targetArray.fill(0);
      return false;
    }
    this.analyser.getByteFrequencyData(targetArray);
    return true;
  }

  destroy() {
    this.playing = false;
    ++this.operation;
    if (this.pauseTimer) clearTimeout(this.pauseTimer);
    if (this.masterFadeFrame) cancelAnimationFrame(this.masterFadeFrame);
    for (const p of this.getPairs()) {
      ++p.sequence;
      if (p.stopTimer) clearTimeout(p.stopTimer);
      p.decks.forEach((d) => {
        d.element.pause();
        if (d.fadeFrame) cancelAnimationFrame(d.fadeFrame);
        d.source?.disconnect();
        d.gain?.disconnect();
      });
      p.output?.disconnect();
    }
    if (this.context) this.context.close();
    this.initialized = false;
  }
}
