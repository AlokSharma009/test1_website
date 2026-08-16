// Universal Audio Player Engine
// Supports full songs (local files, uploaded MP3s, direct stream URLs, and web audio)

const DEFAULT_AUDIO_FILE = '/music.mp3';

class RomanceAudioEngine {
  constructor() {
    this.audio = null;
    this.isPlaying = false;
    this.volume = 0.45;
    this.currentSrc = null;
    this.loop = true;
    this.onEndCallback = null;
    this.onTimeUpdateCallback = null;
    this.onPlayStateChangeCallback = null;
  }

  _ensureAudio(src) {
    const resolvedSrc = src || this.currentSrc || DEFAULT_AUDIO_FILE;

    if (!this.audio || this.currentSrc !== resolvedSrc) {
      if (this.audio) {
        this.audio.pause();
        this.audio.src = '';
      }
      this.audio = new Audio(resolvedSrc);
      this.audio.volume = this.volume;
      this.audio.loop = this.loop;
      this.audio.preload = 'metadata';
      this.currentSrc = resolvedSrc;

      this.audio.addEventListener('ended', () => {
        if (!this.loop) {
          this.isPlaying = false;
          if (this.onPlayStateChangeCallback) this.onPlayStateChangeCallback(false);
        }
        if (this.onEndCallback) this.onEndCallback();
      });

      this.audio.addEventListener('timeupdate', () => {
        if (this.onTimeUpdateCallback) this.onTimeUpdateCallback();
      });

      this.audio.addEventListener('pause', () => {
        this.isPlaying = false;
        if (this.onPlayStateChangeCallback) this.onPlayStateChangeCallback(false);
      });

      this.audio.addEventListener('play', () => {
        this.isPlaying = true;
        if (this.onPlayStateChangeCallback) this.onPlayStateChangeCallback(true);
      });
    }
  }

  start(src = null) {
    if (src) {
      this._ensureAudio(src);
    } else {
      this._ensureAudio();
    }

    if (this.audio) {
      const p = this.audio.play();
      if (p !== undefined) {
        p.then(() => {
          this.isPlaying = true;
          if (this.onPlayStateChangeCallback) this.onPlayStateChangeCallback(true);
        }).catch((err) => {
          console.warn('Audio play was interrupted or requires interaction:', err);
          this.isPlaying = false;
          if (this.onPlayStateChangeCallback) this.onPlayStateChangeCallback(false);
        });
      }
    }
  }

  pause() {
    if (this.audio) {
      this.audio.pause();
    }
    this.isPlaying = false;
    if (this.onPlayStateChangeCallback) this.onPlayStateChangeCallback(false);
  }

  stop() {
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
    }
    this.isPlaying = false;
    if (this.onPlayStateChangeCallback) this.onPlayStateChangeCallback(false);
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  switchTrack(src, trackMeta = null) {
    this.stop();
    this.currentSrc = null;
    this.start(src);
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.audio) {
      this.audio.volume = this.volume;
    }
  }

  seek(seconds) {
    if (this.audio && isFinite(seconds)) {
      this.audio.currentTime = seconds;
    }
  }

  getCurrentTime() {
    return this.audio ? this.audio.currentTime : 0;
  }

  getDuration() {
    return this.audio ? this.audio.duration || 0 : 0;
  }

  onEnd(cb) {
    this.onEndCallback = cb;
  }

  onTimeUpdate(cb) {
    this.onTimeUpdateCallback = cb;
  }

  onPlayStateChange(cb) {
    this.onPlayStateChangeCallback = cb;
  }
}

export const romanceAudio = new RomanceAudioEngine();
