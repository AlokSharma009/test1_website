import React, { useState, useEffect } from 'react';
import { Play, Pause, Music2, Volume2, VolumeX, ChevronUp } from 'lucide-react';
import { romanceAudio } from '../utils/audioSynth';

export default function AudioPlayerBar({ track, isPlaying, onToggle, onOpenPicker }) {
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.45);
  const [isMuted, setIsMuted] = useState(false);

  // Track progress updates
  useEffect(() => {
    const update = () => {
      const current = romanceAudio.getCurrentTime();
      const total = romanceAudio.getDuration();
      setDuration(total);
      setProgress(total > 0 ? (current / total) * 100 : 0);
    };

    romanceAudio.onTimeUpdate(update);
    return () => {};
  }, [track]);

  const handleVolumeChange = (e) => {
    const vol = parseFloat(e.target.value);
    setVolume(vol);
    romanceAudio.setVolume(isMuted ? 0 : vol);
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

  return (
    <div style={{
      position: 'fixed',
      bottom: 0, left: 0, right: 0,
      zIndex: 200,
      background: 'rgba(18, 7, 15, 0.9)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderTop: '1px solid var(--border-subtle)',
      padding: '0.6rem 1.5rem',
    }}>
      {/* Progress Bar */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
        background: 'rgba(255,255,255,0.06)'
      }}>
        <div style={{
          height: '100%', width: `${progress}%`,
          background: 'linear-gradient(90deg, var(--accent-primary), #1DB954)',
          transition: 'width 0.5s linear'
        }} />
      </div>

      <div style={{
        maxWidth: '1200px', margin: '0 auto',
        display: 'flex', alignItems: 'center', gap: '1rem'
      }}>
        {/* Track Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1, minWidth: 0 }}>
          {track?.albumArt ? (
            <img
              src={track.albumArt}
              alt="Album Art"
              style={{ width: '38px', height: '38px', borderRadius: '6px', objectFit: 'cover', flexShrink: 0 }}
            />
          ) : (
            <div style={{
              width: '38px', height: '38px', borderRadius: '6px', flexShrink: 0,
              background: 'rgba(201, 42, 78, 0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Music2 size={16} color="var(--accent-rose)" />
            </div>
          )}

          <div style={{ minWidth: 0 }}>
            <div style={{
              fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-main)',
              whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
            }}>
              {track ? track.name : 'Background Melody'}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {track ? track.artist : 'Your custom music file'}
              {duration > 0 && (
                <span style={{ marginLeft: '0.5rem', color: 'var(--text-dim)' }}>
                  • {formatTime(romanceAudio.getCurrentTime())} / {formatTime(duration)}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Play / Pause */}
        <button
          onClick={onToggle}
          style={{
            width: '40px', height: '40px', borderRadius: '50%',
            background: 'var(--accent-primary)', border: 'none',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: '#fff', flexShrink: 0,
            boxShadow: '0 4px 14px rgba(201,42,78,0.4)',
            transition: 'transform 0.15s ease, box-shadow 0.15s ease'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.08)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? <Pause size={17} fill="#fff" /> : <Play size={17} fill="#fff" />}
        </button>

        {/* Volume Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
          <button
            className="btn-icon"
            onClick={toggleMute}
            style={{ width: '30px', height: '30px' }}
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>
          <input
            type="range"
            min="0" max="1" step="0.05"
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            style={{
              width: '70px', accentColor: '#1DB954', cursor: 'pointer',
              display: 'none'
            }}
            id="volume-slider"
          />
        </div>

        {/* Change Song Button */}
        <button
          className="btn btn-secondary"
          onClick={onOpenPicker}
          style={{ padding: '0.4rem 0.85rem', fontSize: '0.8rem', flexShrink: 0 }}
        >
          <Music2 size={13} />
          <span>Change Song</span>
        </button>
      </div>

      <style>{`
        @media (min-width: 600px) {
          #volume-slider { display: block !important; }
        }
      `}</style>
    </div>
  );
}
