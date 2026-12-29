/**
 * Lightweight Web Audio API sound effects generator for Cryo Bobbin.
 */
export class SoundFX {
  constructor() {
    this.ctx = null;
  }

  _ensureCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _tone(freq, duration, type = 'sine', gainVal = 0.06, endFreq = null) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  playWind(up = true) {
    this._tone(up ? 520 : 340, 0.055, 'triangle', 0.04, up ? 640 : 280);
  }

  playBarrierSwitch() {
    this._tone(440, 0.14, 'sine', 0.04, 620);
  }

  playPenalty() {
    this._tone(190, 0.22, 'sawtooth', 0.07, 75);
  }

  playVictory() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      setTimeout(() => this._tone(f, 0.28, 'sine', 0.06), i * 85);
    });
  }

  playGameOver() {
    [310, 230, 145].forEach((f, i) => {
      setTimeout(() => this._tone(f, 0.28, 'sawtooth', 0.05), i * 110);
    });
  }
}
