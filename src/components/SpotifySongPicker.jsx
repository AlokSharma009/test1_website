import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Search, X, Music, Play, Pause, ExternalLink, AlertCircle, Loader2, Volume2 } from 'lucide-react';
import { searchTracks, isSpotifyConfigured } from '../utils/spotifyService';
import { romanceAudio } from '../utils/audioSynth';

export default function SpotifySongPicker({ isOpen, onClose, currentTrack, onTrackSelect }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [previewingId, setPreviewingId] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const inputRef = useRef(null);
  const debounceTimer = useRef(null);
  const configured = isSpotifyConfigured();

  // Focus input on open
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Cleanup preview on close
  useEffect(() => {
    if (!isOpen) {
      romanceAudio.stop();
      setPreviewingId(null);
      setIsPlaying(false);
    }
  }, [isOpen]);

  // Debounced search
  const doSearch = useCallback(async (q) => {
    if (!q || q.trim().length < 2) {
      setResults([]);
      return;
    }
    setLoading(true);
    setError('');
    try {
      const tracks = await searchTracks(q);
      setResults(tracks);
      if (tracks.length === 0) setError('No songs found. Try a different search.');
    } catch (err) {
      setError(err.message || 'Search failed. Check your Spotify API credentials.');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleQueryChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => doSearch(val), 450);
  };

  const handlePreview = (track) => {
    if (!track.previewUrl) return;

    if (previewingId === track.id && isPlaying) {
      romanceAudio.pause();
      setIsPlaying(false);
    } else {
      romanceAudio.switchTrack(track.previewUrl);
      setPreviewingId(track.id);
      setIsPlaying(true);
      romanceAudio.onEnd(() => {
        setIsPlaying(false);
        setPreviewingId(null);
      });
    }
  };

  const handleSelectTrack = (track) => {
    romanceAudio.stop();
    setPreviewingId(null);
    setIsPlaying(false);
    onTrackSelect(track);
    onClose();
  };

  const formatDuration = (ms) => {
    if (!ms) return '';
    const totalSec = Math.floor(ms / 1000);
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    return `${min}:${String(sec).padStart(2, '0')}`;
  };

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-dialog"
        style={{ maxWidth: '580px', padding: '0', overflow: 'hidden' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          padding: '1.5rem 1.5rem 1rem',
          borderBottom: '1px solid var(--border-subtle)',
          background: 'rgba(29, 185, 84, 0.05)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div style={{
                width: '32px', height: '32px', borderRadius: '50%',
                background: '#1DB954', display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <Music size={16} color="#fff" />
              </div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--text-main)', lineHeight: 1 }}>
                  Choose a Song
                </h3>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  Powered by Spotify • 30-second previews
                </p>
              </div>
            </div>
            <button className="btn-icon" onClick={onClose} aria-label="Close">
              <X size={18} />
            </button>
          </div>

          {/* Search Input */}
          {configured ? (
            <div style={{ position: 'relative' }}>
              <Search
                size={16}
                style={{
                  position: 'absolute', left: '0.9rem', top: '50%',
                  transform: 'translateY(-50%)', color: 'var(--text-dim)', pointerEvents: 'none'
                }}
              />
              {loading && (
                <Loader2
                  size={16}
                  style={{
                    position: 'absolute', right: '0.9rem', top: '50%',
                    transform: 'translateY(-50%)', color: '#1DB954',
                    animation: 'spin 1s linear infinite'
                  }}
                />
              )}
              <input
                ref={inputRef}
                type="text"
                className="form-input"
                value={query}
                onChange={handleQueryChange}
                placeholder="Search songs, artists... (e.g. Tum Hi Ho, Ed Sheeran)"
                style={{ paddingLeft: '2.5rem', paddingRight: '2.5rem' }}
              />
            </div>
          ) : (
            <div style={{
              padding: '0.85rem 1rem',
              background: 'rgba(255, 180, 0, 0.08)',
              border: '1px solid rgba(255, 180, 0, 0.25)',
              borderRadius: 'var(--radius-sm)',
              display: 'flex', gap: '0.6rem', alignItems: 'flex-start'
            }}>
              <AlertCircle size={16} color="#f59e0b" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                <strong style={{ color: '#f59e0b' }}>Spotify credentials not found.</strong>
                <br />
                Create a <code style={{ background: 'rgba(255,255,255,0.08)', padding: '1px 5px', borderRadius: '4px' }}>.env</code> file in the project root with:
                <pre style={{
                  marginTop: '0.5rem', padding: '0.6rem', borderRadius: '6px',
                  background: 'rgba(0,0,0,0.3)', fontSize: '0.8rem', color: '#a3e635', overflowX: 'auto'
                }}>
{`VITE_SPOTIFY_CLIENT_ID=your_id
VITE_SPOTIFY_CLIENT_SECRET=your_secret`}
                </pre>
                Then restart the dev server.
              </div>
            </div>
          )}
        </div>

        {/* Current Playing Track */}
        {currentTrack && (
          <div style={{
            padding: '0.75rem 1.5rem',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex', alignItems: 'center', gap: '0.75rem',
            background: 'rgba(29, 185, 84, 0.06)'
          }}>
            <Volume2 size={14} color="#1DB954" />
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Now set: </span>
            <span style={{ fontSize: '0.85rem', color: '#1DB954', fontWeight: 600 }}>
              {currentTrack.name} — {currentTrack.artist}
            </span>
          </div>
        )}

        {/* Results List */}
        <div style={{ maxHeight: '380px', overflowY: 'auto', padding: '0.75rem 0' }}>
          {/* Error */}
          {error && !loading && (
            <div style={{ padding: '1rem 1.5rem', textAlign: 'center', color: 'var(--text-dim)', fontSize: '0.875rem' }}>
              {error}
            </div>
          )}

          {/* Placeholder state */}
          {!error && !loading && results.length === 0 && query.length < 2 && (
            <div style={{ padding: '2rem 1.5rem', textAlign: 'center', color: 'var(--text-dim)' }}>
              <Music size={32} style={{ margin: '0 auto 0.75rem', display: 'block', opacity: 0.4 }} />
              <p style={{ fontSize: '0.9rem' }}>Search for any song to set as your romantic background melody.</p>
              <p style={{ fontSize: '0.8rem', marginTop: '0.4rem', color: 'var(--text-dim)' }}>
                💡 Try: "Tum Hi Ho", "Perfect", "Raataan Lambiyan"
              </p>
            </div>
          )}

          {/* Track Results */}
          {results.map((track) => {
            const isPreviewing = previewingId === track.id && isPlaying;
            const isSelected = currentTrack?.id === track.id;

            return (
              <div
                key={track.id}
                style={{
                  padding: '0.65rem 1.25rem',
                  display: 'flex', alignItems: 'center', gap: '0.85rem',
                  transition: 'background 0.2s',
                  background: isSelected ? 'rgba(29, 185, 84, 0.08)' : 'transparent',
                  cursor: 'default'
                }}
                onMouseEnter={(e) => { if (!isSelected) e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
                onMouseLeave={(e) => { if (!isSelected) e.currentTarget.style.background = 'transparent'; }}
              >
                {/* Album Art */}
                <div style={{ position: 'relative', flexShrink: 0 }}>
                  {track.albumArt ? (
                    <img
                      src={track.albumArt}
                      alt={track.album}
                      style={{ width: '46px', height: '46px', borderRadius: '6px', objectFit: 'cover' }}
                    />
                  ) : (
                    <div style={{
                      width: '46px', height: '46px', borderRadius: '6px',
                      background: 'var(--bg-card)', display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                      <Music size={18} color="var(--text-dim)" />
                    </div>
                  )}
                  {/* Preview play/pause overlay */}
                  {track.previewUrl && (
                    <button
                      onClick={() => handlePreview(track)}
                      style={{
                        position: 'absolute', inset: 0, display: 'flex',
                        alignItems: 'center', justifyContent: 'center',
                        background: isPreviewing ? 'rgba(0,0,0,0.65)' : 'rgba(0,0,0,0)',
                        borderRadius: '6px', border: 'none', cursor: 'pointer',
                        transition: 'background 0.2s', color: '#fff'
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(0,0,0,0.65)'; }}
                      onMouseLeave={(e) => { if (!isPreviewing) e.currentTarget.style.background = 'rgba(0,0,0,0)'; }}
                      title={isPreviewing ? 'Pause preview' : 'Play 30s preview'}
                    >
                      {isPreviewing ? <Pause size={14} /> : <Play size={14} />}
                    </button>
                  )}
                </div>

                {/* Track Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontSize: '0.9rem', fontWeight: 600,
                    color: isSelected ? '#1DB954' : 'var(--text-main)',
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
                  }}>
                    {track.name}
                    {track.explicit && (
                      <span style={{ fontSize: '0.65rem', marginLeft: '5px', padding: '1px 4px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', color: 'var(--text-dim)' }}>E</span>
                    )}
                  </div>
                  <div style={{
                    fontSize: '0.78rem', color: 'var(--text-muted)',
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
                  }}>
                    {track.artist}
                    {track.album && <span style={{ color: 'var(--text-dim)' }}> • {track.album}</span>}
                  </div>
                </div>

                {/* Duration */}
                <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)', flexShrink: 0 }}>
                  {formatDuration(track.durationMs)}
                </span>

                {/* Action Buttons */}
                <div style={{ display: 'flex', gap: '0.4rem', flexShrink: 0 }}>
                  {track.spotifyUrl && (
                    <a
                      href={track.spotifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-icon"
                      title="Open in Spotify"
                      style={{ width: '32px', height: '32px' }}
                    >
                      <ExternalLink size={13} />
                    </a>
                  )}
                  <button
                    className={`btn ${isSelected ? 'btn-secondary' : 'btn-primary'}`}
                    onClick={() => handleSelectTrack(track)}
                    disabled={isSelected}
                    style={{ padding: '0.3rem 0.7rem', fontSize: '0.78rem', minWidth: '60px' }}
                    title={track.previewUrl ? 'Set as background melody (30s preview)' : 'No preview available for this song'}
                  >
                    {isSelected ? '✓ Set' : track.previewUrl ? 'Set' : 'No Preview'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer note */}
        {results.length > 0 && (
          <div style={{
            padding: '0.75rem 1.5rem',
            borderTop: '1px solid var(--border-subtle)',
            fontSize: '0.75rem', color: 'var(--text-dim)', textAlign: 'center'
          }}>
            🎵 Hover album art to preview • Click <strong>Set</strong> to use as background music (30s Spotify preview)
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin { from { transform: translateY(-50%) rotate(0deg); } to { transform: translateY(-50%) rotate(360deg); } }
      `}</style>
    </div>
  );
}
