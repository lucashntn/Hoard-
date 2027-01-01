/** Web Audio engine with iOS unlock, buses, and pooled CC0 samples. */

type Bus = "music" | "sfx" | "ui";

export class AudioEngine {
  ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private buses: Record<Bus, GainNode> | null = null;
  private buffers = new Map<string, AudioBuffer>();
  private unlocked = false;
  muted = false;
  volumes = { master: 0.9, music: 0.45, sfx: 0.85, ui: 0.7 };
  private lastCoin = 0;
  private musicNodes: AudioNode[] = [];

  async unlock(): Promise<void> {
    if (!this.ctx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new Ctx();
      this.master = this.ctx.createGain();
      const limiter = this.ctx.createDynamicsCompressor();
      limiter.threshold.value = -8;
      limiter.ratio.value = 8;
      this.master.connect(limiter);
      limiter.connect(this.ctx.destination);
      this.buses = {
        music: this.ctx.createGain(),
        sfx: this.ctx.createGain(),
        ui: this.ctx.createGain(),
      };
      for (const bus of Object.values(this.buses)) bus.connect(this.master);
      this.applyVolumes();
    }
    if (this.ctx.state !== "running") await this.ctx.resume();
    this.unlocked = true;
  }

  get ready(): boolean {
    return this.unlocked && !!this.ctx && this.ctx.state === "running";
  }

  async load(base: string): Promise<void> {
    if (!this.ctx) return;
    const names = [
      "coin_handle", "coin_handle2", "metal_click", "chop", "slice", "draw",
      "impact_metal", "impact_metal_med", "bell", "punch", "thud", "ui_confirm",
    ];
    await Promise.all(names.map(async (name) => {
      try {
        const res = await fetch(`${base}assets/audio/${name}.ogg`);
        if (!res.ok) return;
        const buf = await this.ctx!.decodeAudioData(await res.arrayBuffer());
        this.buffers.set(name, buf);
      } catch {
        // Missing audio must never break the raid.
      }
    }));
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    this.applyVolumes();
  }

  private applyVolumes(): void {
    if (!this.master || !this.buses) return;
    this.master.gain.value = this.muted ? 0 : this.volumes.master;
    this.buses.music.gain.value = this.volumes.music;
    this.buses.sfx.gain.value = this.volumes.sfx;
    this.buses.ui.gain.value = this.volumes.ui;
  }

  play(name: string, bus: Bus = "sfx", gain = 1, rate = 1): void {
    if (!this.ready || !this.ctx || !this.buses) return;
    const buffer = this.buffers.get(name);
    if (!buffer) {
      this.blip(bus, 180 + Math.random() * 80, 0.05, gain * 0.3);
      return;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.playbackRate.value = rate;
    const g = this.ctx.createGain();
    g.gain.value = gain;
    src.connect(g);
    g.connect(this.buses[bus]);
    src.start();
  }

  coin(kind: "reclaim" | "spend" | "scatter"): void {
    const now = performance.now();
    if (now - this.lastCoin < 40) return;
    this.lastCoin = now;
    const name = kind === "reclaim" ? "coin_handle" : "coin_handle2";
    const rate = kind === "spend" ? 0.86 : kind === "scatter" ? 0.78 : 1.05;
    this.play(name, "sfx", kind === "reclaim" ? 0.55 : 0.4, rate + Math.random() * 0.08);
  }

  blip(bus: Bus, freq: number, dur: number, gain: number): void {
    if (!this.ready || !this.ctx || !this.buses) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.frequency.value = freq;
    osc.type = "triangle";
    g.gain.value = gain;
    g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + dur);
    osc.connect(g);
    g.connect(this.buses[bus]);
    osc.start();
    osc.stop(this.ctx.currentTime + dur);
  }

  /** Placeholder night/day bed: a low drone plus a slow Hoard-motif pulse. */
  setMood(mood: "night" | "day" | "off"): void {
    this.stopMusic();
    if (mood === "off" || !this.ready || !this.ctx || !this.buses) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = mood === "night" ? 55 : 73;
    g.gain.value = mood === "night" ? 0.05 : 0.035;
    osc.connect(g);
    g.connect(this.buses.music);
    osc.start();
    this.musicNodes.push(osc, g);
    const motif = [293.66, 440, 349.23, 329.63];
    motif.forEach((f, i) => {
      const o = ctx.createOscillator();
      const gg = ctx.createGain();
      o.type = "triangle";
      o.frequency.value = f;
      gg.gain.value = 0.0;
      o.connect(gg);
      gg.connect(this.buses!.music);
      o.start();
      const start = ctx.currentTime + i * 0.45;
      gg.gain.setValueAtTime(0.0001, start);
      gg.gain.exponentialRampToValueAtTime(0.03, start + 0.05);
      gg.gain.exponentialRampToValueAtTime(0.0001, start + 0.4);
      this.musicNodes.push(o, gg);
    });
  }

  private stopMusic(): void {
    for (const n of this.musicNodes) {
      try { (n as OscillatorNode).stop?.(); } catch { /* already stopped */ }
      try { n.disconnect(); } catch { /* */ }
    }
    this.musicNodes = [];
  }
}
