class AudioManager {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private listeners: Set<(muted: boolean) => void> = new Set();

  constructor() {
    // Only access window on the client side
    if (typeof window !== "undefined") {
      const storedMute = localStorage.getItem("portfolio_audio_muted");
      this.isMuted = storedMute === "true";
    }
  }

  private initCtx() {
    if (!this.ctx && typeof window !== "undefined") {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    // Resume context if suspended (common in browser security policies)
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (typeof window !== "undefined") {
      localStorage.setItem("portfolio_audio_muted", String(this.isMuted));
    }
    this.listeners.forEach((listener) => listener(this.isMuted));
    return this.isMuted;
  }

  public getMuteState(): boolean {
    return this.isMuted;
  }

  public subscribe(callback: (muted: boolean) => void) {
    this.listeners.add(callback);
    return () => {
      this.listeners.delete(callback);
    };
  }

  private playTone(
    freqs: number[],
    durations: number[],
    type: OscillatorType = "sine",
    volume = 0.1
  ) {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const context = this.ctx;
    const now = context.currentTime;

    const gainNode = context.createGain();
    gainNode.gain.setValueAtTime(0.001, now);
    
    // Smooth envelope
    let totalDuration = 0;
    durations.forEach((d) => (totalDuration += d));

    gainNode.gain.linearRampToValueAtTime(volume, now + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + totalDuration - 0.01);
    gainNode.connect(context.destination);

    const osc = context.createOscillator();
    osc.type = type;
    
    // Frequency sweeps
    let timeAccumulator = 0;
    freqs.forEach((freq, idx) => {
      osc.frequency.setValueAtTime(freq, now + timeAccumulator);
      timeAccumulator += durations[idx];
    });

    osc.connect(gainNode);
    osc.start(now);
    osc.stop(now + totalDuration);
  }

  public playHover() {
    // Short high-pitch pip
    this.playTone([600, 900], [0.03, 0.05], "square", 0.015);
  }

  public playClick() {
    // Quick laser chirping sound
    this.playTone([800, 400], [0.04, 0.06], "triangle", 0.05);
  }

  public playQuestComplete() {
    // RPG Level up/Quest complete arpeggio
    this.playTone(
      [261.63, 329.63, 392.00, 523.25, 659.25],
      [0.08, 0.08, 0.08, 0.08, 0.2],
      "sine",
      0.06
    );
  }

  public playShoot() {
    // Fast laser shot sweep
    this.playTone([880, 220], [0.05, 0.07], "sawtooth", 0.03);
  }

  public playHit() {
    // Short explosion crunch
    this.playTone([120, 40], [0.04, 0.06], "triangle", 0.08);
  }

  public playExplosion() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    // Synthesize noise-based explosion
    const context = this.ctx;
    const now = context.currentTime;
    const bufferSize = context.sampleRate * 0.4; // 0.4 seconds
    const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = context.createBufferSource();
    noise.buffer = buffer;

    // Filter to make it sound rumbling and deep
    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(400, now);
    filter.frequency.exponentialRampToValueAtTime(10, now + 0.35);

    const gainNode = context.createGain();
    gainNode.gain.setValueAtTime(0.1, now);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

    noise.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(context.destination);

    noise.start(now);
    noise.stop(now + 0.4);
  }
}

// Export as a singleton
export const audioManager = new AudioManager();
