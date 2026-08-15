// Audio Player using a real audio file from /public/
// Place your audio file in the public/ folder and update AUDIO_FILE_PATH below.

const AUDIO_FILE_PATH = '/music.mp3'; // Change this to your filename, e.g. '/my-song.mp3'

class RomanceAudioEngine {
  constructor() {
    this.audio = null;
    this.isPlaying = false;
    this.volume = 0.35;
  }

  _ensureAudio() {
    if (!this.audio) {
      this.audio = new Audio(AUDIO_FILE_PATH);
      this.audio.loop = true;
      this.audio.volume = this.volume;
      this.audio.preload = 'metadata';
    }
  }

  start() {
    this._ensureAudio();
    const playPromise = this.audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          this.isPlaying = true;
        })
        .catch((err) => {
          console.warn('Audio play was blocked by the browser:', err);
          this.isPlaying = false;
        });
    }
    this.isPlaying = true;
  }

  stop() {
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
    }
    this.isPlaying = false;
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
    if (this.audio) {
      this.audio.volume = this.volume;
    }
  }
}

export const romanceAudio = new RomanceAudioEngine();
