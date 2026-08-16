// Universal Audio Player
// Supports:
//   - Local audio file from /public/ folder  (fallback)
//   - Spotify 30-second preview URLs         (when a song is selected via search)

const DEFAULT_AUDIO_FILE = '/music.mp3'; // Your fallback file in /public/

class RomanceAudioEngine {
  constructor() {
    this.audio = null;
    this.isPlaying = false;
    this.volume = 0.45;
    this.currentSrc = null;
    this.onEndCallback = null;
    this.onTimeUpdateCallback = null;
  }

  _ensureAudio(src) {
    const resolvedSrc = src || DEFAULT_AUDIO_FILE;

    // Re-create audio element only if the source changed
    if (!this.audio || this.currentSrc !== resolvedSrc) {
      if (this.audio) {
        this.audio.pause();
        this.audio.src = '';
      }
      this.audio = new Audio(resolvedSrc);
      this.audio.volume = this.volume;
      this.audio.preload = 'metadata';
      this.currentSrc = resolvedSrc;

      // Auto-stop flag when preview ends (Spotify previews are 30s)
      this.audio.addEventListener('ended', () => {
        this.isPlaying = false;
        if (this.onEndCallback) this.onEndCallback();
      });

      if (this.onTimeUpdateCallback) {
        this.audio.addEventListener('timeupdate', this.onTimeUpdateCallback);
      }
    }
  }

  /**
   * Start playback. Pass a Spotify preview URL or leave empty for local file.
   * @param {string|null} src - Audio URL to play (optional)
   */
  start(src = null) {
    this._ensureAudio(src);
    const playPromise = this.audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => { this.isPlaying = true; })
        .catch((err) => {
          console.warn('Audio autoplay blocked:', err);
          this.isPlaying = false;
        });
    }
    this.isPlaying = true;
  }

  /**
   * Stop playback and reset position.
   */
  stop() {
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
    }
    this.isPlaying = false;
  }

  /**
   * Pause without resetting position.
   */
  pause() {
    if (this.audio) this.audio.pause();
    this.isPlaying = false;
  }

  /**
   * Resume from current position.
   */
  resume() {
    if (this.audio) {
      this.audio.play().catch(() => {});
      this.isPlaying = true;
    }
  }

  /**
   * Toggle play/pause. Returns new playing state.
   */
  toggle() {
    if (this.isPlaying) {
      this.pause();
      return false;
    } else {
      this.resume();
      return true;
    }
  }

  /**
   * Switch to a new track (stops current and plays new one).
   * @param {string} src - New audio URL
   */
  switchTrack(src) {
    this.stop();
    this.currentSrc = null; // Force re-creation
    this.start(src);
  }

  /**
   * Set volume (0.0 to 1.0)
   */
  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.audio) this.audio.volume = this.volume;
  }

  /**
   * Get current playback time in seconds.
   */
  getCurrentTime() {
    return this.audio ? this.audio.currentTime : 0;
  }

  /**
   * Get total duration in seconds.
   */
  getDuration() {
    return this.audio ? this.audio.duration || 0 : 0;
  }

  /**
   * Register a callback for when track ends.
   */
  onEnd(cb) {
    this.onEndCallback = cb;
  }

  /**
   * Register a callback for time updates (for progress bar).
   */
  onTimeUpdate(cb) {
    this.onTimeUpdateCallback = cb;
    if (this.audio) {
      this.audio.addEventListener('timeupdate', cb);
    }
  }
}

export const romanceAudio = new RomanceAudioEngine();
