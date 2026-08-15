// Web Audio API Ambient Romantic Synthesizer
// Generates warm, dreamy acoustic-style music-box arpeggios & warm pads with zero external audio assets

class RomanceAudioEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.timerId = null;
    this.masterGain = null;
    this.volume = 0.25;
    this.chordIndex = 0;
    this.noteStep = 0;

    // Romantic Chord Progressions (in Hz frequencies)
    // Progression: Emaj9 -> C#m9 -> Amaj7 -> Bsus4/E
    this.chords = [
      // Emaj9 (E3, B3, D#4, F#4, G#4, B4)
      [164.81, 246.94, 311.13, 369.99, 415.30, 493.88],
      // C#m9 (C#3, G#3, B3, D#4, E4, G#4)
      [138.59, 207.65, 246.94, 311.13, 329.63, 415.30],
      // Amaj9 (A2, E3, G#3, B3, C#4, E4)
      [110.00, 164.81, 207.65, 246.94, 277.18, 329.63],
      // Badd11 (B2, F#3, A#3, D#4, E4, F#4)
      [123.47, 185.00, 233.08, 311.13, 329.63, 369.99]
    ];
  }

  init() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  playMusicBoxNote(freq, time, duration = 1.8) {
    if (!this.ctx || !this.isPlaying) return;

    try {
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      // Sine wave with soft triangle overtone for music box / celesta tone
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, time);

      // Warm low-pass filter
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1400, time);
      filter.Q.setValueAtTime(1.5, time);

      // Envelope: Instant pluck, slow dreamy decay
      noteGain.gain.setValueAtTime(0.001, time);
      noteGain.gain.exponentialRampToValueAtTime(0.12, time + 0.04);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc.start(time);
      osc.stop(time + duration + 0.1);
    } catch (e) {
      console.warn("Audio note play error", e);
    }
  }

  playWarmPad(freq, time, duration = 4.0) {
    if (!this.ctx || !this.isPlaying) return;

    try {
      const osc = this.ctx.createOscillator();
      const padGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq / 2, time);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(600, time);

      padGain.gain.setValueAtTime(0.0001, time);
      padGain.gain.linearRampToValueAtTime(0.04, time + 1.2);
      padGain.gain.linearRampToValueAtTime(0.0001, time + duration);

      osc.connect(filter);
      filter.connect(padGain);
      padGain.connect(this.masterGain);

      osc.start(time);
      osc.stop(time + duration + 0.1);
    } catch (e) {
      console.warn("Audio pad play error", e);
    }
  }

  step() {
    if (!this.isPlaying || !this.ctx) return;

    const currentChord = this.chords[this.chordIndex];
    const now = this.ctx.currentTime;

    // Trigger base pad on chord change
    if (this.noteStep === 0) {
      this.playWarmPad(currentChord[0], now, 3.8);
    }

    // Play sparkling melody notes from current chord
    const noteFreq = currentChord[this.noteStep % currentChord.length];
    this.playMusicBoxNote(noteFreq * (Math.random() > 0.6 ? 2 : 1), now, 2.2);

    this.noteStep++;
    if (this.noteStep >= currentChord.length) {
      this.noteStep = 0;
      this.chordIndex = (this.chordIndex + 1) % this.chords.length;
    }
  }

  start() {
    this.init();
    if (this.isPlaying) return;
    this.isPlaying = true;

    // Start playback loop (note every 450ms creates a romantic music box tempo)
    this.step();
    this.timerId = setInterval(() => {
      this.step();
    }, 460);
  }

  stop() {
    this.isPlaying = false;
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    }
  }
}

export const romanceAudio = new RomanceAudioEngine();
