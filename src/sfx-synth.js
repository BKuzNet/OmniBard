// OmniBard 2.0 - Процедурный синтез разовых SFX (One-Shot) и атмосферных генераторов на Web Audio API

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function createNoiseBuffer(ctx, durationSec, color = "white") {
  const sr = ctx.sampleRate;
  const len = Math.max(1, Math.floor(sr * durationSec));
  const buf = ctx.createBuffer(2, len, sr);
  for (let ch = 0; ch < 2; ch++) {
    const out = buf.getChannelData(ch);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      if (color === "white") {
        out[i] = w;
      } else if (color === "pink") {
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.96900 * b2 + w * 0.1538520;
        b3 = 0.86650 * b3 + w * 0.3104856;
        b4 = 0.55000 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.0168980;
        out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
        b6 = w * 0.115926;
      } else {
        // brown
        last = (last + 0.02 * w) / 1.02;
        out[i] = last * 3.2;
      }
    }
  }
  return buf;
}

function createHallImpulse(ctx, seconds = 2.1, decay = 2.6) {
  const sr = ctx.sampleRate;
  const len = Math.floor(sr * seconds);
  const buf = ctx.createBuffer(2, len, sr);
  for (let ch = 0; ch < 2; ch++) {
    const data = buf.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / len;
      const env = Math.pow(1 - t, decay);
      const raw = (Math.random() * 2 - 1) * env;
      lp = lp * 0.72 + raw * 0.28;
      data[i] = lp;
    }
  }
  return buf;
}

export class SfxSynth {
  constructor() {
    this.ctx = null;
    this.output = null;
    this.reverb = null;
    this.reverbGain = null;
    this.whiteBuf = null;
    this.pinkBuf = null;
    this.brownBuf = null;
    this.customBuffers = new Map(); // padId -> AudioBuffer
    this.sampleCache = new Map();   // url -> AudioBuffer
    this.lastVariantIdx = new Map(); // padId -> number
  }

  attach(ctx, destination) {
    if (this.ctx === ctx && this.output === destination) return;
    this.ctx = ctx;
    this.output = destination;
    this.whiteBuf = createNoiseBuffer(ctx, 4, "white");
    this.pinkBuf = createNoiseBuffer(ctx, 5, "pink");
    this.brownBuf = createNoiseBuffer(ctx, 5, "brown");

    this.reverb = ctx.createConvolver();
    this.reverb.buffer = createHallImpulse(ctx, 2.2, 2.5);
    this.reverbGain = ctx.createGain();
    this.reverbGain.gain.value = 0.34;
    this.reverb.connect(this.reverbGain);
    this.reverbGain.connect(destination);
  }

  async setCustomAudio(padId, blob) {
    if (!this.ctx) return;
    const arr = await blob.arrayBuffer();
    const decoded = await this.ctx.decodeAudioData(arr.slice(0));
    this.customBuffers.set(padId, decoded);
  }

  clearCustomAudio(padId) {
    this.customBuffers.delete(padId);
  }

  connectOut(node, wet = 0.28) {
    node.connect(this.output);
    if (wet > 0 && this.reverb) {
      const send = this.ctx.createGain();
      send.gain.value = wet;
      node.connect(send);
      send.connect(this.reverb);
    }
  }

  async trigger(padId, sampleUrls = null) {
    if (!this.ctx || !this.output) return;
    const now = this.ctx.currentTime;

    // 1. Пользовательский звук на этой кнопке всегда имеет приоритет
    if (this.customBuffers.has(padId)) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.customBuffers.get(padId);
      src.playbackRate.value = rand(0.97, 1.03);
      const gain = this.ctx.createGain();
      gain.gain.value = 0.95;
      src.connect(gain);
      gain.connect(this.output);
      src.start(now);
      return;
    }

    // 2. Реальный CC0-сэмпл (несколько вариаций без повторов подряд)
    if (Array.isArray(sampleUrls) && sampleUrls.length > 0) {
      let idx = Math.floor(Math.random() * sampleUrls.length);
      if (sampleUrls.length > 1 && this.lastVariantIdx.get(padId) === idx) {
        idx = (idx + 1) % sampleUrls.length;
      }
      this.lastVariantIdx.set(padId, idx);
      const url = sampleUrls[idx];

      // В file:// directMode воспроизводим через HTMLAudio напрямую (обход CORS на fetch)
      if (window.location.protocol === "file:") {
        try {
          const el = new Audio(url);
          el.volume = Math.max(0, Math.min(1, this.output.gain?.value ?? 0.85));
          el.play().catch(() => {});
          return;
        } catch {
          // fallback к синтезу
        }
      } else {
        try {
          let buf = this.sampleCache.get(url);
          if (!buf) {
            const resp = await fetch(url);
            if (resp.ok) {
              const raw = await resp.arrayBuffer();
              buf = await this.ctx.decodeAudioData(raw.slice(0));
              this.sampleCache.set(url, buf);
            }
          }
          if (buf) {
            const src = this.ctx.createBufferSource();
            src.buffer = buf;
            src.playbackRate.value = rand(0.96, 1.04);
            const g = this.ctx.createGain();
            g.gain.value = 0.95;
            src.connect(g);
            this.connectOut(g, 0.2);
            src.start(this.ctx.currentTime);
            return;
          }
        } catch {
          // fallback к синтезу ниже
        }
      }
    }

    // 3. Встроенный процедурный синтез Web Audio API
    switch (padId) {
      case "sword": return this.playSword(now);
      case "arrow": return this.playArrow(now);
      case "impact": return this.playImpact(now);
      case "horn": return this.playHorn(now);
      case "fireball": return this.playFireball(now);
      case "ice": return this.playIce(now);
      case "darkWhisper": return this.playDarkWhisper(now);
      case "heal": return this.playHeal(now);
      case "teleport": return this.playTeleport(now);
      case "door": return this.playDoor(now);
      case "trap": return this.playTrap(now);
      case "collapse": return this.playCollapse(now);
      case "coins": return this.playCoins(now);
      case "knock": return this.playKnock(now);
      case "thunder": return this.playThunder(now);
      case "bell": return this.playBell(now);
      case "roar": return this.playRoar(now);
      case "wolf": return this.playWolf(now);
      case "crow": return this.playCrow(now);
      case "twig": return this.playTwig(now);
      case "glasses": return this.playGlasses(now);
      case "hush": return this.playHushThump(now);
      default: return;
    }
  }

  playSword(t) {
    const ctx = this.ctx;
    const pitch = rand(0.9, 1.12);
    // Металлический звон из негармонических резонансных мод клинка
    const modes = [1180, 1790, 2610, 3420, 4680, 6120];
    const bus = ctx.createGain();
    bus.gain.setValueAtTime(0.45, t);
    this.connectOut(bus, 0.32);

    modes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq * pitch * rand(0.98, 1.02), t);
      osc.frequency.exponentialRampToValueAtTime(freq * pitch * 0.97, t + 0.55);
      const g = ctx.createGain();
      const amp = 0.24 / (idx + 1);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(amp, t + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, t + rand(0.32, 0.72) / (1 + idx * 0.22));
      osc.connect(g);
      g.connect(bus);
      osc.start(t);
      osc.stop(t + 0.8);
    });

    // Скрежет стали и искровая атака
    const noise = ctx.createBufferSource();
    noise.buffer = this.whiteBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(4200 * pitch, t);
    bp.frequency.exponentialRampToValueAtTime(1600 * pitch, t + 0.16);
    bp.Q.value = 3.2;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.55, t);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    noise.connect(bp);
    bp.connect(ng);
    ng.connect(bus);
    noise.start(t, rand(0, 2), 0.22);
  }

  playArrow(t) {
    const ctx = this.ctx;
    const pitch = rand(0.92, 1.08);
    const bus = ctx.createGain();
    bus.gain.value = 0.65;
    this.connectOut(bus, 0.18);

    // Щелчок тетивы
    const twang = ctx.createOscillator();
    twang.type = "triangle";
    twang.frequency.setValueAtTime(210 * pitch, t);
    twang.frequency.exponentialRampToValueAtTime(92 * pitch, t + 0.12);
    const tg = ctx.createGain();
    tg.gain.setValueAtTime(0.28, t);
    tg.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
    twang.connect(tg);
    tg.connect(bus);
    twang.start(t);
    twang.stop(t + 0.16);

    // Свист полёта стрелы
    const whoosh = ctx.createBufferSource();
    whoosh.buffer = this.whiteBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 5.5;
    bp.frequency.setValueAtTime(2800 * pitch, t + 0.02);
    bp.frequency.exponentialRampToValueAtTime(680 * pitch, t + 0.32);
    const wg = ctx.createGain();
    wg.gain.setValueAtTime(0.0001, t);
    wg.gain.linearRampToValueAtTime(0.45, t + 0.07);
    wg.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
    whoosh.connect(bp);
    bp.connect(wg);
    wg.connect(bus);
    whoosh.start(t + 0.01, rand(0, 2), 0.36);

    // Глухой удар древка в дерево/цель
    const hitT = t + rand(0.26, 0.34);
    const thud = ctx.createOscillator();
    thud.type = "sine";
    thud.frequency.setValueAtTime(165 * pitch, hitT);
    thud.frequency.exponentialRampToValueAtTime(52, hitT + 0.09);
    const hg = ctx.createGain();
    hg.gain.setValueAtTime(0.42, hitT);
    hg.gain.exponentialRampToValueAtTime(0.0001, hitT + 0.11);
    thud.connect(hg);
    hg.connect(bus);
    thud.start(hitT);
    thud.stop(hitT + 0.13);
  }

  playImpact(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.85;
    this.connectOut(bus, 0.35);

    const sub = ctx.createOscillator();
    sub.type = "sine";
    sub.frequency.setValueAtTime(rand(115, 138), t);
    sub.frequency.exponentialRampToValueAtTime(32, t + 0.36);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.85, t);
    sg.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
    sub.connect(sg);
    sg.connect(bus);
    sub.start(t);
    sub.stop(t + 0.45);

    const crunch = ctx.createBufferSource();
    crunch.buffer = this.brownBuf;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(950, t);
    lp.frequency.exponentialRampToValueAtTime(140, t + 0.25);
    const cg = ctx.createGain();
    cg.gain.setValueAtTime(0.6, t);
    cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    crunch.connect(lp);
    lp.connect(cg);
    cg.connect(bus);
    crunch.start(t, rand(0, 2), 0.32);
  }

  playHorn(t) {
    const ctx = this.ctx;
    const base = rand(128, 142); // Глубокий рог около C3/D3
    const bus = ctx.createGain();
    bus.gain.setValueAtTime(0.0001, t);
    bus.gain.linearRampToValueAtTime(0.48, t + 0.38);
    bus.gain.setValueAtTime(0.45, t + 1.5);
    bus.gain.exponentialRampToValueAtTime(0.0001, t + 2.6);

    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(420, t);
    lp.frequency.linearRampToValueAtTime(1180, t + 0.55);
    lp.frequency.linearRampToValueAtTime(640, t + 2.4);
    lp.Q.value = 1.6;
    bus.connect(lp);
    this.connectOut(lp, 0.58);

    // 2 расстроенных sawtooth + квинта для мощного медного тембра
    [1, 1.006, 1.498].forEach((ratio, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 2 ? "triangle" : "sawtooth";
      osc.frequency.setValueAtTime(base * ratio * 0.96, t);
      osc.frequency.linearRampToValueAtTime(base * ratio, t + 0.35);
      osc.frequency.linearRampToValueAtTime(base * ratio * 0.992, t + 2.5);
      const g = ctx.createGain();
      g.gain.value = idx === 2 ? 0.22 : 0.35;
      osc.connect(g);
      g.connect(bus);
      osc.start(t);
      osc.stop(t + 2.7);
    });
  }

  playFireball(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.85;
    this.connectOut(bus, 0.42);

    // Короткий свист запуска
    const pre = ctx.createBufferSource();
    pre.buffer = this.pinkBuf;
    const preF = ctx.createBiquadFilter();
    preF.type = "bandpass";
    preF.frequency.setValueAtTime(420, t);
    preF.frequency.exponentialRampToValueAtTime(1600, t + 0.18);
    preF.Q.value = 2.2;
    const preG = ctx.createGain();
    preG.gain.setValueAtTime(0.001, t);
    preG.gain.linearRampToValueAtTime(0.35, t + 0.16);
    preG.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
    pre.connect(preF);
    preF.connect(preG);
    preG.connect(bus);
    pre.start(t, rand(0, 2), 0.28);

    // Взрыв ударной волны
    const boomT = t + 0.16;
    const sub = ctx.createOscillator();
    sub.type = "sine";
    sub.frequency.setValueAtTime(98, boomT);
    sub.frequency.exponentialRampToValueAtTime(24, boomT + 0.75);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.85, boomT);
    sg.gain.exponentialRampToValueAtTime(0.0001, boomT + 0.9);
    sub.connect(sg);
    sg.connect(bus);
    sub.start(boomT);
    sub.stop(boomT + 0.95);

    // Рёв пламени
    const roar = ctx.createBufferSource();
    roar.buffer = this.brownBuf;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(1900, boomT);
    lp.frequency.exponentialRampToValueAtTime(180, boomT + 1.65);
    const rg = ctx.createGain();
    rg.gain.setValueAtTime(0.001, boomT);
    rg.gain.linearRampToValueAtTime(0.85, boomT + 0.04);
    rg.gain.exponentialRampToValueAtTime(0.0001, boomT + 1.7);
    roar.connect(lp);
    lp.connect(rg);
    rg.connect(bus);
    roar.start(boomT, rand(0, 2), 1.8);
  }

  playIce(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.6;
    this.connectOut(bus, 0.45);

    // Серия хрустальных тресков и осколков
    for (let i = 0; i < 8; i++) {
      const dt = i * rand(0.028, 0.075);
      const osc = ctx.createOscillator();
      osc.type = "sine";
      const f = rand(2100, 6200);
      osc.frequency.setValueAtTime(f, t + dt);
      osc.frequency.exponentialRampToValueAtTime(f * rand(0.86, 0.96), t + dt + 0.16);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t + dt);
      g.gain.linearRampToValueAtTime(rand(0.12, 0.28), t + dt + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dt + rand(0.12, 0.34));
      osc.connect(g);
      g.connect(bus);
      osc.start(t + dt);
      osc.stop(t + dt + 0.4);
    }

    const frost = ctx.createBufferSource();
    frost.buffer = this.whiteBuf;
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 3400;
    const fg = ctx.createGain();
    fg.gain.setValueAtTime(0.001, t);
    fg.gain.linearRampToValueAtTime(0.28, t + 0.08);
    fg.gain.exponentialRampToValueAtTime(0.0001, t + 0.85);
    frost.connect(hp);
    hp.connect(fg);
    fg.connect(bus);
    frost.start(t, rand(0, 2), 0.9);
  }

  playDarkWhisper(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.62;
    this.connectOut(bus, 0.65);

    // 3 формантных шипящих голоса
    [680, 1250, 2150].forEach((center, idx) => {
      const src = ctx.createBufferSource();
      src.buffer = this.pinkBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.Q.value = 9;
      bp.frequency.setValueAtTime(center * rand(0.85, 1.15), t);
      bp.frequency.linearRampToValueAtTime(center * rand(0.75, 1.3), t + 1.1);
      bp.frequency.linearRampToValueAtTime(center * 0.8, t + 2.1);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t + idx * 0.14);
      g.gain.linearRampToValueAtTime(0.32, t + 0.6 + idx * 0.14);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
      src.connect(bp);
      bp.connect(g);
      g.connect(bus);
      src.start(t + idx * 0.12, rand(0, 2), 2.3);
    });

    // Тревожный низкий пульс
    const sub = ctx.createOscillator();
    sub.type = "sine";
    sub.frequency.setValueAtTime(62, t);
    sub.frequency.exponentialRampToValueAtTime(44, t + 2.0);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.0001, t);
    sg.gain.linearRampToValueAtTime(0.34, t + 0.4);
    sg.gain.exponentialRampToValueAtTime(0.0001, t + 2.1);
    sub.connect(sg);
    sg.connect(bus);
    sub.start(t);
    sub.stop(t + 2.2);
  }

  playHeal(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.5;
    this.connectOut(bus, 0.62);

    // Тёплый мажорный перезвон с плавным арпеджио (D5, F#5, A5, D6, E6)
    const notes = [587.33, 739.99, 880.0, 1174.66, 1318.51];
    notes.forEach((f, idx) => {
      const dt = idx * 0.085;
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, t + dt);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t + dt);
      g.gain.linearRampToValueAtTime(0.22 / (1 + idx * 0.15), t + dt + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dt + 1.55);
      osc.connect(g);
      g.connect(bus);
      osc.start(t + dt);
      osc.stop(t + dt + 1.65);
    });
  }

  playTeleport(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.65;
    this.connectOut(bus, 0.5);

    // Всасывающий вихрь вверх + пространственный хлопок
    const sweep = ctx.createOscillator();
    sweep.type = "sine";
    sweep.frequency.setValueAtTime(140, t);
    sweep.frequency.exponentialRampToValueAtTime(1600, t + 0.34);
    sweep.frequency.exponentialRampToValueAtTime(70, t + 0.62);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.001, t);
    sg.gain.linearRampToValueAtTime(0.38, t + 0.32);
    sg.gain.exponentialRampToValueAtTime(0.0001, t + 0.68);
    sweep.connect(sg);
    sg.connect(bus);
    sweep.start(t);
    sweep.stop(t + 0.72);

    const air = ctx.createBufferSource();
    air.buffer = this.pinkBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 4;
    bp.frequency.setValueAtTime(300, t);
    bp.frequency.exponentialRampToValueAtTime(3400, t + 0.34);
    bp.frequency.exponentialRampToValueAtTime(220, t + 0.7);
    const ag = ctx.createGain();
    ag.gain.setValueAtTime(0.001, t);
    ag.gain.linearRampToValueAtTime(0.55, t + 0.34);
    ag.gain.exponentialRampToValueAtTime(0.0001, t + 0.75);
    air.connect(bp);
    bp.connect(ag);
    ag.connect(bus);
    air.start(t, rand(0, 2), 0.8);
  }

  playDoor(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.58;
    this.connectOut(bus, 0.42);

    // Скрип петель (модулированный резонансный пилообразный импульс)
    const osc = ctx.createOscillator();
    osc.type = "sawtooth";
    const startF = rand(180, 240);
    osc.frequency.setValueAtTime(startF, t);
    osc.frequency.linearRampToValueAtTime(startF * 1.45, t + 0.45);
    osc.frequency.linearRampToValueAtTime(startF * 1.12, t + 0.95);
    osc.frequency.linearRampToValueAtTime(startF * 1.62, t + 1.35);

    const bp1 = ctx.createBiquadFilter();
    bp1.type = "bandpass";
    bp1.frequency.value = 780;
    bp1.Q.value = 8;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.26, t + 0.18);
    g.gain.linearRampToValueAtTime(0.14, t + 0.65);
    g.gain.linearRampToValueAtTime(0.24, t + 1.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.45);

    osc.connect(bp1);
    bp1.connect(g);
    g.connect(bus);
    osc.start(t);
    osc.stop(t + 1.5);
  }

  playTrap(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.72;
    this.connectOut(bus, 0.25);

    // Чёткий механический щелчок замка/плиты + срыв пружины
    [0, 0.085].forEach((dt, idx) => {
      const click = ctx.createBufferSource();
      click.buffer = this.whiteBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = idx === 0 ? 2800 : 1900;
      bp.Q.value = 4;
      const g = ctx.createGain();
      g.gain.setValueAtTime(idx === 0 ? 0.55 : 0.72, t + dt);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dt + (idx === 0 ? 0.035 : 0.09));
      click.connect(bp);
      bp.connect(g);
      g.connect(bus);
      click.start(t + dt, rand(0, 2), 0.1);
    });

    const spring = ctx.createOscillator();
    spring.type = "triangle";
    spring.frequency.setValueAtTime(840, t + 0.085);
    spring.frequency.exponentialRampToValueAtTime(220, t + 0.28);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.26, t + 0.085);
    sg.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    spring.connect(sg);
    sg.connect(bus);
    spring.start(t + 0.085);
    spring.stop(t + 0.32);
  }

  playCollapse(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.8;
    this.connectOut(bus, 0.5);

    // Серия падающих камней + пыльный грохот
    const rumble = ctx.createBufferSource();
    rumble.buffer = this.brownBuf;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(520, t);
    lp.frequency.exponentialRampToValueAtTime(110, t + 2.2);
    const rg = ctx.createGain();
    rg.gain.setValueAtTime(0.001, t);
    rg.gain.linearRampToValueAtTime(0.75, t + 0.12);
    rg.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);
    rumble.connect(lp);
    lp.connect(rg);
    rg.connect(bus);
    rumble.start(t, rand(0, 1.5), 2.5);

    for (let i = 0; i < 7; i++) {
      const dt = rand(0.04, 1.35);
      const thud = ctx.createOscillator();
      thud.type = "sine";
      thud.frequency.setValueAtTime(rand(70, 140), t + dt);
      thud.frequency.exponentialRampToValueAtTime(28, t + dt + 0.16);
      const tg = ctx.createGain();
      tg.gain.setValueAtTime(rand(0.18, 0.45), t + dt);
      tg.gain.exponentialRampToValueAtTime(0.0001, t + dt + 0.22);
      thud.connect(tg);
      tg.connect(bus);
      thud.start(t + dt);
      thud.stop(t + dt + 0.24);
    }
  }

  playCoins(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.48;
    this.connectOut(bus, 0.25);

    const count = 7;
    for (let i = 0; i < count; i++) {
      const dt = i * rand(0.025, 0.065);
      const f1 = rand(3600, 5600);
      [f1, f1 * 1.41, f1 * 2.13].forEach((f, j) => {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, t + dt);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t + dt);
        g.gain.linearRampToValueAtTime(0.15 / (j + 1), t + dt + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dt + rand(0.18, 0.35));
        osc.connect(g);
        g.connect(bus);
        osc.start(t + dt);
        osc.stop(t + dt + 0.4);
      });
    }
  }

  playKnock(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.78;
    this.connectOut(bus, 0.34);

    [0, 0.26, 0.53].forEach((dt) => {
      const k = t + dt + rand(-0.015, 0.015);
      const body = ctx.createOscillator();
      body.type = "sine";
      body.frequency.setValueAtTime(rand(150, 175), k);
      body.frequency.exponentialRampToValueAtTime(68, k + 0.075);
      const bg = ctx.createGain();
      bg.gain.setValueAtTime(0.55, k);
      bg.gain.exponentialRampToValueAtTime(0.0001, k + 0.09);
      body.connect(bg);
      bg.connect(bus);
      body.start(k);
      body.stop(k + 0.11);

      const tap = ctx.createBufferSource();
      tap.buffer = this.pinkBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 620;
      bp.Q.value = 2.5;
      const tg = ctx.createGain();
      tg.gain.setValueAtTime(0.45, k);
      tg.gain.exponentialRampToValueAtTime(0.0001, k + 0.045);
      tap.connect(bp);
      bp.connect(tg);
      tg.connect(bus);
      tap.start(k, rand(0, 2), 0.06);
    });
  }

  playThunder(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.92;
    this.connectOut(bus, 0.65);

    // Сухой треск молнии
    const crack = ctx.createBufferSource();
    crack.buffer = this.whiteBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(1600, t);
    bp.frequency.exponentialRampToValueAtTime(220, t + 0.35);
    const cg = ctx.createGain();
    cg.gain.setValueAtTime(0.85, t);
    cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
    crack.connect(bp);
    bp.connect(cg);
    cg.connect(bus);
    crack.start(t, rand(0, 1.5), 0.45);

    // Долгий низкий раскат
    const roll = ctx.createBufferSource();
    roll.buffer = this.brownBuf;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(260, t + 0.04);
    lp.frequency.exponentialRampToValueAtTime(65, t + 3.4);
    const rg = ctx.createGain();
    rg.gain.setValueAtTime(0.001, t);
    rg.gain.linearRampToValueAtTime(0.95, t + 0.08);
    rg.gain.linearRampToValueAtTime(0.55, t + 0.9);
    rg.gain.linearRampToValueAtTime(0.68, t + 1.35);
    rg.gain.exponentialRampToValueAtTime(0.0001, t + 3.6);
    roll.connect(lp);
    lp.connect(rg);
    rg.connect(bus);
    roll.start(t, rand(0, 1), 3.7);
  }

  playBell(t) {
    const ctx = this.ctx;
    const base = rand(188, 206);
    const bus = ctx.createGain();
    bus.gain.value = 0.56;
    this.connectOut(bus, 0.65);

    // Классический колокольный спектр (hum, prime, minor third, fifth, nominal)
    const partials = [
      [0.5, 0.42, 3.6],
      [1.0, 0.55, 3.0],
      [1.19, 0.36, 2.6],
      [1.5, 0.25, 2.2],
      [2.0, 0.32, 1.9],
      [2.76, 0.16, 1.2]
    ];
    partials.forEach(([ratio, amp, dur]) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(base * ratio, t);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(amp, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g);
      g.connect(bus);
      osc.start(t);
      osc.stop(t + dur + 0.05);
    });
  }

  playRoar(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.78;
    this.connectOut(bus, 0.48);

    // Низкий хриплый рёв (sawtooth + шумовая хрипотца через формантный фильтр)
    const osc = ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(rand(78, 92), t);
    osc.frequency.linearRampToValueAtTime(118, t + 0.32);
    osc.frequency.exponentialRampToValueAtTime(48, t + 1.55);

    const growl = ctx.createOscillator();
    growl.type = "sine";
    growl.frequency.value = 26;
    const growlGain = ctx.createGain();
    growlGain.gain.value = 18;
    growl.connect(growlGain);
    growlGain.connect(osc.frequency);

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(340, t);
    bp.frequency.linearRampToValueAtTime(520, t + 0.4);
    bp.frequency.exponentialRampToValueAtTime(160, t + 1.6);
    bp.Q.value = 2.4;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.55, t + 0.22);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.7);

    osc.connect(bp);
    bp.connect(g);
    g.connect(bus);
    osc.start(t);
    growl.start(t);
    osc.stop(t + 1.75);
    growl.stop(t + 1.75);

    // Дыхание/рык
    const breath = ctx.createBufferSource();
    breath.buffer = this.brownBuf;
    const blp = ctx.createBiquadFilter();
    blp.type = "bandpass";
    blp.frequency.value = 460;
    blp.Q.value = 1.6;
    const bg = ctx.createGain();
    bg.gain.setValueAtTime(0.001, t);
    bg.gain.linearRampToValueAtTime(0.6, t + 0.25);
    bg.gain.exponentialRampToValueAtTime(0.0001, t + 1.65);
    breath.connect(blp);
    blp.connect(bg);
    bg.connect(bus);
    breath.start(t, rand(0, 1.5), 1.75);
  }

  playWolf(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.52;
    this.connectOut(bus, 0.72);

    const osc = ctx.createOscillator();
    osc.type = "triangle";
    const f0 = rand(290, 340);
    osc.frequency.setValueAtTime(f0 * 0.78, t);
    osc.frequency.exponentialRampToValueAtTime(f0 * 1.48, t + 0.55);
    osc.frequency.linearRampToValueAtTime(f0 * 1.42, t + 1.45);
    osc.frequency.exponentialRampToValueAtTime(f0 * 0.72, t + 2.45);

    const vib = ctx.createOscillator();
    vib.frequency.value = 5.4;
    const vg = ctx.createGain();
    vg.gain.value = 7;
    vib.connect(vg);
    vg.connect(osc.frequency);

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(680, t);
    bp.frequency.linearRampToValueAtTime(1050, t + 0.7);
    bp.frequency.linearRampToValueAtTime(520, t + 2.4);
    bp.Q.value = 2.8;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.55, t + 0.45);
    g.gain.linearRampToValueAtTime(0.42, t + 1.6);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.55);

    osc.connect(bp);
    bp.connect(g);
    g.connect(bus);
    osc.start(t);
    vib.start(t);
    osc.stop(t + 2.6);
    vib.stop(t + 2.6);
  }

  playCrow(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.54;
    this.connectOut(bus, 0.55);

    [0, 0.42].forEach((dt) => {
      const k = t + dt + rand(-0.02, 0.03);
      const osc = ctx.createOscillator();
      osc.type = "sawtooth";
      const base = rand(430, 510);
      osc.frequency.setValueAtTime(base * 1.1, k);
      osc.frequency.exponentialRampToValueAtTime(base * 0.82, k + 0.28);

      const rasp = ctx.createOscillator();
      rasp.frequency.value = 44;
      const rg = ctx.createGain();
      rg.gain.value = 65;
      rasp.connect(rg);
      rg.connect(osc.frequency);

      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 1350;
      bp.Q.value = 3.5;

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, k);
      g.gain.linearRampToValueAtTime(0.46, k + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, k + 0.31);

      osc.connect(bp);
      bp.connect(g);
      g.connect(bus);
      osc.start(k);
      rasp.start(k);
      osc.stop(k + 0.34);
      rasp.stop(k + 0.34);
    });
  }

  playTwig(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.72;
    this.connectOut(bus, 0.28);

    [0, 0.045, 0.095].forEach((dt, idx) => {
      const snap = ctx.createBufferSource();
      snap.buffer = this.whiteBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = rand(1800, 3800) - idx * 350;
      bp.Q.value = 3.0;
      const g = ctx.createGain();
      g.gain.setValueAtTime(idx === 1 ? 0.8 : 0.45, t + dt);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dt + rand(0.025, 0.055));
      snap.connect(bp);
      bp.connect(g);
      g.connect(bus);
      snap.start(t + dt, rand(0, 2), 0.07);
    });
  }

  playGlasses(t) {
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.46;
    this.connectOut(bus, 0.34);

    [0, 0.055].forEach((dt) => {
      const f = rand(2150, 2650);
      [1, 1.54, 2.38].forEach((ratio, idx) => {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f * ratio, t + dt);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t + dt);
        g.gain.linearRampToValueAtTime(0.24 / (idx + 1), t + dt + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dt + rand(0.32, 0.58) / (1 + idx * 0.35));
        osc.connect(g);
        g.connect(bus);
        osc.start(t + dt);
        osc.stop(t + dt + 0.65);
      });
    });
  }

  playHushThump(t) {
    const ctx = this.ctx;
    const sub = ctx.createOscillator();
    sub.type = "sine";
    sub.frequency.setValueAtTime(92, t);
    sub.frequency.exponentialRampToValueAtTime(38, t + 0.24);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.45, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    sub.connect(g);
    this.connectOut(g, 0.2);
    sub.start(t);
    sub.stop(t + 0.3);
  }
}

// Процедурные бесшовные слои атмосферы (Метель, Камин, Шёпоты тьмы, Гул склепа)
export class ProceduralLayer {
  constructor(ctx, kindId, destination) {
    this.ctx = ctx;
    this.kindId = kindId;
    this.output = ctx.createGain();
    this.output.gain.value = 0;
    this.output.connect(destination);
    this.running = false;
    this.nodes = [];
    this.crackleTimer = null;
    this.targetLevel = 0;
  }

  start() {
    if (this.running) return;
    this.running = true;
    const ctx = this.ctx;

    if (this.kindId === "blizzard") {
      const buf = createNoiseBuffer(ctx, 6, "pink");
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;

      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 540;
      bp.Q.value = 3.2;

      const lfo = ctx.createOscillator();
      lfo.type = "sine";
      lfo.frequency.value = 0.14;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 310;
      lfo.connect(lfoGain);
      lfoGain.connect(bp.frequency);

      const ice = ctx.createBufferSource();
      ice.buffer = createNoiseBuffer(ctx, 5, "white");
      ice.loop = true;
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 4200;
      const iceG = ctx.createGain();
      iceG.gain.value = 0.08;

      const bodyG = ctx.createGain();
      bodyG.gain.value = 0.55;

      src.connect(bp);
      bp.connect(bodyG);
      bodyG.connect(this.output);

      ice.connect(hp);
      hp.connect(iceG);
      iceG.connect(this.output);

      src.start();
      ice.start();
      lfo.start();
      this.nodes.push(src, ice, lfo, bp, hp, bodyG, iceG, lfoGain);
    } else if (this.kindId === "hearth") {
      // Мягкий глубокий гул камина + случайный негромкий треск поленьев
      const buf = createNoiseBuffer(ctx, 6, "brown");
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;

      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 280;
      const bodyG = ctx.createGain();
      bodyG.gain.value = 0.45;
      src.connect(lp);
      lp.connect(bodyG);
      bodyG.connect(this.output);
      src.start();
      this.nodes.push(src, lp, bodyG);

      const white = createNoiseBuffer(ctx, 2, "white");
      const schedulePop = () => {
        if (!this.running) return;
        const now = ctx.currentTime;
        const pop = ctx.createBufferSource();
        pop.buffer = white;
        const f = ctx.createBiquadFilter();
        f.type = "bandpass";
        f.frequency.value = rand(1400, 4200);
        f.Q.value = 3;
        const pg = ctx.createGain();
        pg.gain.setValueAtTime(rand(0.06, 0.2), now);
        pg.gain.exponentialRampToValueAtTime(0.0001, now + rand(0.015, 0.05));
        pop.connect(f);
        f.connect(pg);
        pg.connect(this.output);
        pop.start(now, rand(0, 1.5), 0.06);
        this.crackleTimer = window.setTimeout(schedulePop, rand(180, 1100));
      };
      schedulePop();
    } else if (this.kindId === "whispers") {
      // Два медленно плывущих формантных шёпота
      const buf = createNoiseBuffer(ctx, 6, "pink");
      [820, 1650].forEach((freq, idx) => {
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.value = freq;
        bp.Q.value = 10;

        const lfo = ctx.createOscillator();
        lfo.frequency.value = idx === 0 ? 0.19 : 0.13;
        const lg = ctx.createGain();
        lg.gain.value = idx === 0 ? 220 : 380;
        lfo.connect(lg);
        lg.connect(bp.frequency);

        const ampLfo = ctx.createOscillator();
        ampLfo.frequency.value = idx === 0 ? 0.09 : 0.07;
        const ampG = ctx.createGain();
        ampG.gain.value = 0.22;
        const vca = ctx.createGain();
        vca.gain.value = 0.26;
        ampLfo.connect(ampG);
        ampG.connect(vca.gain);

        src.connect(bp);
        bp.connect(vca);
        vca.connect(this.output);
        src.start(0, idx * 2.1);
        lfo.start();
        ampLfo.start();
        this.nodes.push(src, bp, lfo, lg, ampLfo, ampG, vca);
      });
    } else if (this.kindId === "cryptDrone") {
      // Глубокий давящий резонанс каменных катакомб (55 Гц + 82.4 Гц + модуляция)
      [55, 82.4, 109.6].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx === 0 ? "sine" : "triangle";
        osc.frequency.value = freq;
        const lp = ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.value = 190;
        const g = ctx.createGain();
        g.gain.value = idx === 0 ? 0.24 : 0.1;

        const lfo = ctx.createOscillator();
        lfo.frequency.value = 0.06 + idx * 0.03;
        const lg = ctx.createGain();
        lg.gain.value = 0.04;
        lfo.connect(lg);
        lg.connect(g.gain);

        osc.connect(lp);
        lp.connect(g);
        g.connect(this.output);
        osc.start();
        lfo.start();
        this.nodes.push(osc, lp, g, lfo, lg);
      });
    } else if (this.kindId === "torch") {
      // Близкий факел: мягкий шипящий ветер пламени + плотный живой треск смолы
      const buf = createNoiseBuffer(ctx, 5, "pink");
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 620;
      bp.Q.value = 1.1;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 3.2;
      const lg = ctx.createGain();
      lg.gain.value = 120;
      lfo.connect(lg);
      lg.connect(bp.frequency);
      const bodyG = ctx.createGain();
      bodyG.gain.value = 0.36;
      src.connect(bp);
      bp.connect(bodyG);
      bodyG.connect(this.output);
      src.start();
      lfo.start();
      this.nodes.push(src, bp, lfo, lg, bodyG);

      const white = createNoiseBuffer(ctx, 2, "white");
      const pop = () => {
        if (!this.running) return;
        const now = ctx.currentTime;
        const s = ctx.createBufferSource();
        s.buffer = white;
        const f = ctx.createBiquadFilter();
        f.type = "bandpass";
        f.frequency.value = rand(2200, 5200);
        f.Q.value = 2.5;
        const g = ctx.createGain();
        g.gain.setValueAtTime(rand(0.05, 0.16), now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + rand(0.012, 0.038));
        s.connect(f);
        f.connect(g);
        g.connect(this.output);
        s.start(now, rand(0, 1.5), 0.05);
        this.crackleTimer = window.setTimeout(pop, rand(90, 520));
      };
      pop();
    } else if (this.kindId === "cauldron") {
      // Кипящий алхимический котёл: густой гул + органические пузыри
      const buf = createNoiseBuffer(ctx, 5, "brown");
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 360;
      const bg = ctx.createGain();
      bg.gain.value = 0.28;
      src.connect(lp);
      lp.connect(bg);
      bg.connect(this.output);
      src.start();
      this.nodes.push(src, lp, bg);

      const bubble = () => {
        if (!this.running) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        osc.type = "sine";
        const f = rand(210, 520);
        osc.frequency.setValueAtTime(f, now);
        osc.frequency.exponentialRampToValueAtTime(f * rand(1.6, 2.3), now + rand(0.05, 0.11));
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(rand(0.08, 0.2), now + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
        osc.connect(g);
        g.connect(this.output);
        osc.start(now);
        osc.stop(now + 0.14);
        this.crackleTimer = window.setTimeout(bubble, rand(110, 420));
      };
      bubble();
    } else if (this.kindId === "creaks") {
      // Редкие скрипы старого деревянного дома / корабельных балок
      const scheduleCreak = () => {
        if (!this.running) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        osc.type = "sawtooth";
        const f = rand(120, 260);
        const dur = rand(0.35, 0.9);
        osc.frequency.setValueAtTime(f, now);
        osc.frequency.linearRampToValueAtTime(f * rand(0.82, 1.28), now + dur);
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.value = rand(520, 950);
        bp.Q.value = 8;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(rand(0.06, 0.15), now + dur * 0.4);
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc.connect(bp);
        bp.connect(g);
        g.connect(this.output);
        osc.start(now);
        osc.stop(now + dur + 0.05);
        this.crackleTimer = window.setTimeout(scheduleCreak, rand(2400, 6800));
      };
      scheduleCreak();
    } else if (this.kindId === "clockwork") {
      // Мерный часовой механизм башни мага / подземелья
      const white = createNoiseBuffer(ctx, 1.5, "white");
      let tick = true;
      const step = () => {
        if (!this.running) return;
        const now = ctx.currentTime;
        const s = ctx.createBufferSource();
        s.buffer = white;
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.value = tick ? 2900 : 2250;
        bp.Q.value = 6.5;
        const g = ctx.createGain();
        g.gain.setValueAtTime(tick ? 0.24 : 0.18, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
        s.connect(bp);
        bp.connect(g);
        g.connect(this.output);
        s.start(now, rand(0, 1), 0.04);
        tick = !tick;
        this.crackleTimer = window.setTimeout(step, 500);
      };
      step();
    } else if (this.kindId === "battleAmbience") {
      // Далёкий гул осады: тлеющий пожар, глухие удары и редкий лязг вдали
      const buf = createNoiseBuffer(ctx, 6, "brown");
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 340;
      const bg = ctx.createGain();
      bg.gain.value = 0.42;
      src.connect(lp);
      lp.connect(bg);
      bg.connect(this.output);
      src.start();
      this.nodes.push(src, lp, bg);

      const distantHit = () => {
        if (!this.running) return;
        const now = ctx.currentTime;
        const isClash = Math.random() > 0.55;
        if (isClash) {
          const osc = ctx.createOscillator();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(rand(950, 1900), now);
          const bp = ctx.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.value = 1400;
          const g = ctx.createGain();
          g.gain.setValueAtTime(rand(0.04, 0.11), now);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
          osc.connect(bp);
          bp.connect(g);
          g.connect(this.output);
          osc.start(now);
          osc.stop(now + 0.25);
        } else {
          const osc = ctx.createOscillator();
          osc.type = "sine";
          osc.frequency.setValueAtTime(rand(70, 105), now);
          osc.frequency.exponentialRampToValueAtTime(28, now + 0.35);
          const g = ctx.createGain();
          g.gain.setValueAtTime(rand(0.12, 0.26), now);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
          osc.connect(g);
          g.connect(this.output);
          osc.start(now);
          osc.stop(now + 0.45);
        }
        this.crackleTimer = window.setTimeout(distantHit, rand(750, 2600));
      };
      distantHit();
    }
  }

  setLevel(level, fadeSec = 1.2) {
    this.targetLevel = Math.max(0, Math.min(1, level));
    if (this.targetLevel > 0.001 && !this.running) {
      this.start();
    }
    const now = this.ctx.currentTime;
    this.output.gain.cancelScheduledValues(now);
    this.output.gain.setValueAtTime(this.output.gain.value, now);
    this.output.gain.linearRampToValueAtTime(this.targetLevel, now + Math.max(0.04, fadeSec));
  }

  stop(fadeSec = 1.0) {
    if (!this.running) return;
    this.setLevel(0, fadeSec);
    if (this.crackleTimer) {
      clearTimeout(this.crackleTimer);
      this.crackleTimer = null;
    }
    const oldNodes = this.nodes;
    this.nodes = [];
    this.running = false;
    window.setTimeout(() => {
      oldNodes.forEach((n) => {
        try {
          if (typeof n.stop === "function") n.stop();
          n.disconnect();
        } catch {
          // ignore
        }
      });
    }, Math.max(100, fadeSec * 1000 + 80));
  }
}
