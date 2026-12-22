// Web Audio API synthesized music-box & magical sound effects engine.
// Zero external MP3 dependencies; never autoplays before user interaction.

class MagicalSoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.isMusicPlaying = false;
    this.schedulerTimer = null;
    this.stepIndex = 0;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.7;
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.24;
      this.musicGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.35;
      this.sfxGain.connect(this.masterGain);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  // Soft celesta / music-box note
  playBellNote(freq, duration = 0.9, volume = 0.22, destination = 'music', delaySec = 0) {
    const ctx = this.ensureContext();
    if (!ctx || !freq) return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.16, now);
    overtoneGain.gain.exponentialRampToValueAtTime(0.001, now + duration * 0.45);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);

    const target = destination === 'sfx' ? this.sfxGain : this.musicGain;
    gain.connect(target);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.05);
    overtone.stop(now + duration + 0.05);
  }

  startMusic() {
    const ctx = this.ensureContext();
    if (!ctx || this.isMusicPlaying) return;

    this.isMusicPlaying = true;
    this.stepIndex = 0;

    // Gentle dreamy music-box melody inspired by Happy Birthday + pastel lullaby arpeggios (in Hz)
    const melody = [
      // Phrase 1: C5 C5 D5 C5 F5 E5
      { f: 523.25, b: 174.61 },
      { f: 523.25, b: 261.63 },
      { f: 587.33, b: 349.23 },
      { f: 523.25, b: 261.63 },
      { f: 698.46, b: 220.0 },
      { f: 659.25, b: 329.63 },
      { f: null, b: 261.63 },
      // Phrase 2: C5 C5 D5 C5 G5 F5
      { f: 523.25, b: 196.0 },
      { f: 523.25, b: 293.66 },
      { f: 587.33, b: 392.0 },
      { f: 523.25, b: 293.66 },
      { f: 783.99, b: 174.61 },
      { f: 698.46, b: 261.63 },
      { f: null, b: 349.23 },
      // Phrase 3: C5 C5 C6 A5 F5 E5 D5
      { f: 523.25, b: 174.61 },
      { f: 523.25, b: 261.63 },
      { f: 1046.5, b: 349.23 },
      { f: 880.0, b: 220.0 },
      { f: 698.46, b: 233.08 },
      { f: 659.25, b: 293.66 },
      { f: 587.33, b: 233.08 },
      { f: null, b: 196.0 },
      // Phrase 4: Bb5 Bb5 A5 F5 G5 F5
      { f: 932.33, b: 233.08 },
      { f: 932.33, b: 349.23 },
      { f: 880.0, b: 220.0 },
      { f: 698.46, b: 196.0 },
      { f: 783.99, b: 261.63 },
      { f: 698.46, b: 174.61 },
      { f: null, b: 261.63 },
      { f: null, b: 349.23 },
    ];

    const tick = () => {
      if (!this.isMusicPlaying) return;
      const step = melody[this.stepIndex % melody.length];
      if (step.f) {
        this.playBellNote(step.f, 1.15, 0.22, 'music', 0);
      }
      if (step.b) {
        this.playBellNote(step.b, 1.35, 0.09, 'music', 0.04);
      }
      this.stepIndex += 1;
    };

    tick();
    this.schedulerTimer = window.setInterval(tick, 470);
  }

  stopMusic() {
    this.isMusicPlaying = false;
    if (this.schedulerTimer) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
  }

  toggleMusic() {
    if (this.isMusicPlaying) {
      this.stopMusic();
      return false;
    }
    this.startMusic();
    return true;
  }

  // Ascending magical chime when the gift box opens
  playGiftOpen() {
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51, 1567.98];
    notes.forEach((freq, i) => {
      this.playBellNote(freq, 1.1, 0.2, 'sfx', i * 0.07);
    });
  }

  // Soft sparkle chime for stars & butterflies
  playSparkle() {
    const pentatonic = [783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98];
    const base = pentatonic[Math.floor(Math.random() * pentatonic.length)];
    this.playBellNote(base, 0.65, 0.16, 'sfx', 0);
    this.playBellNote(base * 1.5, 0.5, 0.09, 'sfx', 0.06);
  }

  // Gentle puff / pop for candles & balloons
  playPop() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.12);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  // Warm chord when opening the envelope
  playEnvelopeOpen() {
    const chord = [523.25, 659.25, 783.99, 1046.5];
    chord.forEach((freq, i) => {
      this.playBellNote(freq, 1.3, 0.14, 'sfx', i * 0.08);
    });
  }

  // Celestial wish chime for the moon finale
  playWish() {
    const notes = [659.25, 783.99, 987.77, 1174.66, 1567.98];
    notes.forEach((freq, i) => {
      this.playBellNote(freq, 1.4, 0.15, 'sfx', i * 0.09);
    });
  }
}

export const soundEngine = new MagicalSoundEngine();
