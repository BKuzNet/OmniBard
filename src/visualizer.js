// OmniBard 2.0 - Живой Canvas-визуализатор сцены с реакцией на звук и режим боя

export class StageVisualizer {
  constructor(canvas, engine) {
    this.canvas = canvas;
    this.engine = engine;
    this.ctx = canvas.getContext("2d");
    this.freq = new Uint8Array(256);
    this.raf = null;
    this.width = 1;
    this.height = 1;
    this.energy = 0;
    this.lastFrame = 0;
    this.playing = false;
    this.intensity = 1;
    this.combat = false;
    this.batterySaver = false;
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(canvas);
    this.resize();
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.width = Math.max(1, rect.width);
    this.height = Math.max(1, rect.height);
    this.canvas.width = Math.round(this.width * dpr);
    this.canvas.height = Math.round(this.height * dpr);
    if (this.ctx) {
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    this.draw(performance.now());
  }

  updateState({ playing, intensity, combat, batterySaver }) {
    this.playing = playing;
    this.intensity = intensity;
    this.combat = combat;
    this.batterySaver = batterySaver;

    if (this.playing && !this.batterySaver && !this.reducedMotion) {
      if (!this.raf) {
        const tick = (now) => {
          if (now - this.lastFrame > 32) {
            this.draw(now);
            this.lastFrame = now;
          }
          this.raf = requestAnimationFrame(tick);
        };
        this.raf = requestAnimationFrame(tick);
      }
    } else {
      if (this.raf) {
        cancelAnimationFrame(this.raf);
        this.raf = null;
      }
      this.draw(0);
    }
  }

  drawGlow(x, y, r, colorTemplate, alpha) {
    const ctx = this.ctx;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, colorTemplate.replace("ALPHA", alpha.toFixed(3)));
    grad.addColorStop(1, colorTemplate.replace("ALPHA", "0"));
    ctx.fillStyle = grad;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  draw(now = 0) {
    const ctx = this.ctx;
    if (!ctx) return;
    const W = this.width;
    const H = this.height;
    ctx.clearRect(0, 0, W, H);

    const hasAudio = this.engine.getFrequencyData(this.freq);
    let low = 0;
    let mid = 0;
    for (let i = 2; i < 18; i++) low += this.freq[i];
    for (let i = 18; i < 72; i++) mid += this.freq[i];
    low /= 4080;
    mid /= 13770;
    const targetEnergy = hasAudio ? Math.min(1, low * 0.72 + mid * 0.65) : this.playing ? 0.16 : 0;
    this.energy += (targetEnergy - this.energy) * 0.1;

    const scale = 0.45 + this.intensity * 0.17;
    const t = this.reducedMotion || this.batterySaver ? 0 : now * 0.00003;

    ctx.globalCompositeOperation = "screen";
    if (this.combat) {
      this.drawGlow(
        W * (0.24 + Math.sin(t * 2.1) * 0.07),
        H * 0.45,
        Math.max(W, H) * 0.52,
        "rgba(220, 68, 48, ALPHA)",
        (0.065 + this.energy * 0.12) * scale
      );
      this.drawGlow(
        W * (0.76 + Math.cos(t * 1.4) * 0.06),
        H * 0.35,
        Math.max(W, H) * 0.44,
        "rgba(235, 145, 58, ALPHA)",
        (0.04 + this.energy * 0.08) * scale
      );
    } else {
      this.drawGlow(
        W * (0.22 + Math.sin(t * 1.7) * 0.06),
        H * 0.44,
        Math.max(W, H) * 0.48,
        "rgba(53, 151, 158, ALPHA)",
        (0.04 + this.energy * 0.085) * scale
      );
      this.drawGlow(
        W * (0.77 + Math.cos(t) * 0.05),
        H * 0.34,
        Math.max(W, H) * 0.4,
        "rgba(119, 151, 99, ALPHA)",
        (0.03 + this.energy * 0.065) * scale
      );
    }
    ctx.globalCompositeOperation = "source-over";

    // Мягкие полосы атмосферной дымки
    for (let i = 0; i < 4; i++) {
      const y = H * (0.68 + i * 0.075);
      const drift = Math.sin(t * (2.2 + i * 0.25) + i) * W * 0.08;
      const g = ctx.createLinearGradient(0, y, W, y);
      const rgb = this.combat ? "238, 172, 152" : "184, 208, 207";
      g.addColorStop(0, `rgba(${rgb}, 0)`);
      g.addColorStop(0.45, `rgba(${rgb}, ${(0.018 + this.energy * 0.028).toFixed(3)})`);
      g.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(W * 0.5 + drift, y, W * 0.72, H * 0.075, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  destroy() {
    if (this.raf) cancelAnimationFrame(this.raf);
    this.resizeObserver.disconnect();
  }
}
