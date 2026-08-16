import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Play, Pause, Music, Settings, Upload, Search } from 'lucide-react';
import { romanceAudio } from '../utils/audioSynth';

export default function AudioNavbarDropdown({
  currentTrack,
  isPlaying,
  onTogglePlay,
  onOpenSongPicker
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.45);
  const [isMuted, setIsMuted] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [isOpen]);

  // Update time and progress
  useEffect(() => {
    const handleTimeUpdate = () => {
      const curr = romanceAudio.getCurrentTime();
      const dur = romanceAudio.getDuration();
      setCurrentTime(curr);
      setDuration(dur);
      setProgress(dur > 0 ? (curr / dur) * 100 : 0);
    };

    romanceAudio.onTimeUpdate(handleTimeUpdate);
    return () => {};
  }, [currentTrack]);

  const handleSeek = (e) => {
    const seekPercent = parseFloat(e.target.value);
    const targetSeconds = (seekPercent / 100) * duration;
    romanceAudio.seek(targetSeconds);
    setProgress(seekPercent);
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    romanceAudio.setVolume(isMuted ? 0 : val);
  };

  const toggleMute = () => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    romanceAudio.setVolume(newMuted ? 0 : volume);
  };

  const formatTime = (secs) => {
    if (!secs || isNaN(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  const trackTitle = currentTrack ? currentTrack.name : 'Romantic Melody';
  const trackArtist = currentTrack ? currentTrack.artist : 'Default Background Audio';

  return (
    <div style={{ position: 'relative' }} ref={dropdownRef}>
      {/* Navbar Speaker Icon Button */}
      <button
        className={`btn-icon ${isPlaying ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        title="Audio & Song Controls"
        aria-label="Audio Controls"
        style={{ position: 'relative' }}
      >
        {isMuted || (!isPlaying && !currentTrack) ? (
          <VolumeX size={18} />
        ) : (
          <Volume2 size={18} />
        )}

        {/* Small playing equalizer dot badge */}
        {isPlaying && (
          <span style={{
            position: 'absolute', top: '4px', right: '4px',
            width: '7px', height: '7px', borderRadius: '50%',
            background: 'var(--accent-gold)', boxShadow: '0 0 8px var(--accent-gold)',
            animation: 'pulseHeart 1.5s infinite ease-in-out'
          }} />
        )}
      </button>

      {/* Floating Glassmorphic Audio Popover */}
      {isOpen && (
        <div style={{
          position: 'absolute',
          top: 'calc(100% + 10px)',
          right: 0,
          width: '310px',
          background: 'rgba(24, 10, 20, 0.95)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-md)',
          padding: '1.25rem',
          boxShadow: '0 15px 35px rgba(0,0,0,0.6)',
          zIndex: 1000,
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          animation: 'slideUp 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
        }}>
          {/* Header & Track Info */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {currentTrack?.albumArt ? (
              <img
                src={currentTrack.albumArt}
                alt="Art"
                style={{ width: '42px', height: '42px', borderRadius: '8px', objectFit: 'cover' }}
              />
            ) : (
              <div style={{
                width: '42px', height: '42px', borderRadius: '8px',
                background: 'rgba(201, 42, 78, 0.2)', display: 'flex',
                alignItems: 'center', justifyContent: 'center', flexShrink: 0
              }}>
                <Music size={20} color="var(--accent-rose)" />
              </div>
            )}

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
                fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)',
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
              }}>
                {trackTitle}
              </div>
              <div style={{
                fontSize: '0.75rem', color: 'var(--text-muted)',
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
              }}>
                {trackArtist}
              </div>
            </div>

            {/* Big Play / Pause Button */}
            <button
              onClick={onTogglePlay}
              style={{
                width: '36px', height: '36px', borderRadius: '50%',
                background: 'var(--accent-primary)', border: 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: '#fff', flexShrink: 0,
                boxShadow: '0 4px 12px rgba(201,42,78,0.4)',
                transition: 'transform 0.15s ease'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.08)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause size={15} fill="#fff" /> : <Play size={15} fill="#fff" />}
            </button>
          </div>

          {/* Seekable Progress Bar */}
          <div>
            <input
              type="range"
              min="0"
              max="100"
              step="0.5"
              value={progress}
              onChange={handleSeek}
              style={{
                width: '100%', accentColor: 'var(--accent-primary)',
                height: '4px', cursor: 'pointer'
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-dim)', marginTop: '2px' }}>
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Volume Control */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <button
              className="btn-icon"
              onClick={toggleMute}
              style={{ width: '28px', height: '28px' }}
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              style={{ flex: 1, accentColor: 'var(--accent-gold)', height: '4px', cursor: 'pointer' }}
            />
          </div>

          {/* Change / Upload Song Button */}
          <button
            className="btn btn-primary"
            onClick={() => {
              setIsOpen(false);
              onOpenSongPicker();
            }}
            style={{ width: '100%', padding: '0.5rem', fontSize: '0.82rem', justifyContent: 'center' }}
          >
            <Search size={14} />
            <span>Search / Upload Song</span>
          </button>
        </div>
      )}
    </div>
  );
}
