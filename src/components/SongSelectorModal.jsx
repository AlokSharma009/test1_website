import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Search, X, Music, Play, Pause, Upload, Link, AlertCircle, Loader2, Volume2, Check, Sparkles } from 'lucide-react';
import { searchTracks, isSpotifyConfigured } from '../utils/spotifyService';
import { romanceAudio } from '../utils/audioSynth';

export default function SongSelectorModal({
  isOpen,
  onClose,
  currentTrack,
  onTrackSelect
}) {
  const [activeTab, setActiveTab] = useState('search'); // 'search' | 'upload' | 'url'
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [previewingId, setPreviewingId] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [customUrl, setCustomUrl] = useState('');
  const [customTitle, setCustomTitle] = useState('');
  const [uploadFileName, setUploadFileName] = useState('');

  const inputRef = useRef(null);
  const fileInputRef = useRef(null);
  const debounceTimer = useRef(null);

  useEffect(() => {
    if (isOpen && activeTab === 'search' && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen, activeTab]);

  useEffect(() => {
    if (!isOpen) {
      setPreviewingId(null);
      setIsPlaying(false);
    }
  }, [isOpen]);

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
      if (tracks.length === 0) setError('No songs found. Try searching by artist or song title.');
    } catch (err) {
      setError(err.message || 'Search error.');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleQueryChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => doSearch(val), 400);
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
    onTrackSelect(track);
    onClose();
  };

  // Upload Full MP3 from computer/phone
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fileUrl = URL.createObjectURL(file);
    const fileName = file.name.replace(/\.[^/.]+$/, ""); // Strip extension

    const newTrack = {
      id: `local-upload-${Date.now()}`,
      name: fileName,
      artist: 'Your Full Audio File (Full Song)',
      album: 'Uploaded Song',
      albumArt: null,
      previewUrl: fileUrl,
      isFullSong: true,
      source: 'local-upload'
    };

    setUploadFileName(file.name);
    onTrackSelect(newTrack);
    onClose();
  };

  // Custom Audio URL submission (e.g. Dropbox / CDN / Raw audio)
  const handleUrlSubmit = (e) => {
    e.preventDefault();
    if (!customUrl.trim()) return;

    const newTrack = {
      id: `custom-url-${Date.now()}`,
      name: customTitle.trim() || 'Custom Full Song',
      artist: 'Custom Stream (Full Song)',
      album: 'Web Audio',
      albumArt: null,
      previewUrl: customUrl.trim(),
      isFullSong: true,
      source: 'url'
    };

    onTrackSelect(newTrack);
    onClose();
  };

  // Reset to default music.mp3 in public folder
  const handleSetDefault = () => {
    const defaultTrack = {
      id: 'default-file',
      name: 'Default Romantic Song',
      artist: 'From /public/music.mp3',
      album: 'ForeverUs',
      albumArt: null,
      previewUrl: '/music.mp3',
      isFullSong: true,
      source: 'default'
    };
    onTrackSelect(defaultTrack);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-dialog"
        style={{ maxWidth: '600px', padding: '0', overflow: 'hidden' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          padding: '1.5rem 1.5rem 1rem',
          borderBottom: '1px solid var(--border-subtle)',
          background: 'rgba(230, 197, 148, 0.04)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div style={{
                width: '34px', height: '34px', borderRadius: '50%',
                background: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <Music size={17} color="#fff" />
              </div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', color: 'var(--text-main)', lineHeight: 1 }}>
                  Choose Your Background Song
                </h3>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  Pick from Spotify / Apple Music, or upload your own 100% full song!
                </p>
              </div>
            </div>
            <button className="btn-icon" onClick={onClose} aria-label="Close">
              <X size={18} />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div style={{
            display: 'flex', gap: '0.5rem', background: 'rgba(255,255,255,0.05)',
            padding: '4px', borderRadius: 'var(--radius-pill)'
          }}>
            <button
              className={`btn ${activeTab === 'search' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ flex: 1, padding: '0.45rem', fontSize: '0.82rem' }}
              onClick={() => setActiveTab('search')}
            >
              <Search size={14} />
              <span>Search Songs</span>
            </button>
            <button
              className={`btn ${activeTab === 'upload' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ flex: 1, padding: '0.45rem', fontSize: '0.82rem' }}
              onClick={() => setActiveTab('upload')}
            >
              <Upload size={14} />
              <span>Upload Full Song (MP3)</span>
            </button>
            <button
              className={`btn ${activeTab === 'url' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ flex: 1, padding: '0.45rem', fontSize: '0.82rem' }}
              onClick={() => setActiveTab('url')}
            >
              <Link size={14} />
              <span>Audio URL</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Search */}
        {activeTab === 'search' && (
          <div>
            <div style={{ padding: '1rem 1.5rem 0.5rem' }}>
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
                      transform: 'translateY(-50%)', color: 'var(--accent-gold)',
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
                  placeholder="Search any song (e.g. Tum Hi Ho, Perfect, Kesariya)..."
                  style={{ paddingLeft: '2.5rem', paddingRight: '2.5rem' }}
                />
              </div>

              {/* Note about 30s preview vs full upload */}
              <p style={{ fontSize: '0.74rem', color: 'var(--text-dim)', marginTop: '0.5rem', textAlign: 'center' }}>
                💡 <em>Note: Online music search provides 30-second previews. To play a <strong>100% full 4-minute song</strong>, use the <strong>Upload Full Song</strong> tab above!</em>
              </p>
            </div>

            {/* Results */}
            <div style={{ maxHeight: '320px', overflowY: 'auto', padding: '0.5rem 0' }}>
              {error && !loading && (
                <div style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                  {error}
                </div>
              )}

              {!error && !loading && results.length === 0 && query.length < 2 && (
                <div style={{ padding: '2rem 1.5rem', textAlign: 'center', color: 'var(--text-dim)' }}>
                  <Music size={28} style={{ margin: '0 auto 0.5rem', display: 'block', opacity: 0.4 }} />
                  <p style={{ fontSize: '0.85rem' }}>Type any artist or song name to find romance melodies.</p>
                </div>
              )}

              {results.map((track) => {
                const isPreviewing = previewingId === track.id && isPlaying;
                const isSelected = currentTrack?.id === track.id;

                return (
                  <div
                    key={track.id}
                    style={{
                      padding: '0.65rem 1.25rem',
                      display: 'flex', alignItems: 'center', gap: '0.85rem',
                      background: isSelected ? 'rgba(230, 197, 148, 0.08)' : 'transparent',
                      transition: 'background 0.15s ease'
                    }}
                    onMouseEnter={(e) => { if (!isSelected) e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
                    onMouseLeave={(e) => { if (!isSelected) e.currentTarget.style.background = 'transparent'; }}
                  >
                    <div style={{ position: 'relative', flexShrink: 0 }}>
                      {track.albumArt ? (
                        <img
                          src={track.albumArt}
                          alt={track.album}
                          style={{ width: '44px', height: '44px', borderRadius: '6px', objectFit: 'cover' }}
                        />
                      ) : (
                        <div style={{
                          width: '44px', height: '44px', borderRadius: '6px',
                          background: 'var(--bg-card)', display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                          <Music size={16} color="var(--text-dim)" />
                        </div>
                      )}
                      {track.previewUrl && (
                        <button
                          onClick={() => handlePreview(track)}
                          style={{
                            position: 'absolute', inset: 0, display: 'flex',
                            alignItems: 'center', justifyContent: 'center',
                            background: isPreviewing ? 'rgba(0,0,0,0.6)' : 'rgba(0,0,0,0)',
                            borderRadius: '6px', border: 'none', cursor: 'pointer', color: '#fff'
                          }}
                          title={isPreviewing ? 'Pause preview' : 'Play preview'}
                        >
                          {isPreviewing ? <Pause size={14} /> : <Play size={14} />}
                        </button>
                      )}
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{
                        fontSize: '0.88rem', fontWeight: 600,
                        color: isSelected ? 'var(--accent-gold)' : 'var(--text-main)',
                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
                      }}>
                        {track.name}
                      </div>
                      <div style={{
                        fontSize: '0.76rem', color: 'var(--text-muted)',
                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
                      }}>
                        {track.artist}
                      </div>
                    </div>

                    <button
                      className={`btn ${isSelected ? 'btn-secondary' : 'btn-primary'}`}
                      onClick={() => handleSelectTrack(track)}
                      disabled={isSelected}
                      style={{ padding: '0.3rem 0.75rem', fontSize: '0.78rem', flexShrink: 0 }}
                    >
                      {isSelected ? '✓ Active' : 'Set Song'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 2: Upload Full MP3 */}
        {activeTab === 'upload' && (
          <div style={{ padding: '2rem 1.5rem', textAlign: 'center' }}>
            <div style={{
              border: '2px dashed var(--border-subtle)', borderRadius: 'var(--radius-md)',
              padding: '2.5rem 1.5rem', background: 'rgba(255,255,255,0.02)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem'
            }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(201, 42, 78, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-primary)' }}>
                <Upload size={26} />
              </div>
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--text-main)' }}>
                Play Your Entire Full-Length Song
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', maxWidth: '420px', lineHeight: 1.5 }}>
                Select any MP3 or audio file from your device. It will play the <strong>100% full song without any 30-second cut-offs</strong> and loop endlessly.
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*,.mp3,.wav,.ogg,.m4a"
                onChange={handleFileUpload}
                style={{ display: 'none' }}
              />

              <button
                className="btn btn-primary"
                onClick={() => fileInputRef.current?.click()}
                style={{ marginTop: '0.5rem', padding: '0.65rem 1.5rem' }}
              >
                <Upload size={16} />
                <span>Choose Audio File From Device</span>
              </button>

              {uploadFileName && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--accent-gold)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                  <Check size={14} />
                  <span>Loaded: {uploadFileName}</span>
                </div>
              )}
            </div>

            <div style={{ marginTop: '1.25rem' }}>
              <button
                className="btn btn-secondary"
                onClick={handleSetDefault}
                style={{ fontSize: '0.82rem', padding: '0.4rem 0.9rem' }}
              >
                Reset to Default /public/music.mp3 File
              </button>
            </div>
          </div>
        )}

        {/* Tab 3: Direct Audio URL */}
        {activeTab === 'url' && (
          <form onSubmit={handleUrlSubmit} style={{ padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Song Title (Optional)</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Our Special Song"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Direct Audio Stream / MP3 URL</label>
              <input
                type="url"
                className="form-input"
                placeholder="https://example.com/song.mp3"
                value={customUrl}
                onChange={(e) => setCustomUrl(e.target.value)}
                required
              />
              <span style={{ fontSize: '0.74rem', color: 'var(--text-dim)', marginTop: '4px' }}>
                Paste any direct link to an MP3 or audio stream to play full song without limits.
              </span>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
              <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                <Sparkles size={15} />
                <span>Set Audio URL</span>
              </button>
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      <style>{`
        @keyframes spin { from { transform: translateY(-50%) rotate(0deg); } to { transform: translateY(-50%) rotate(360deg); } }
      `}</style>
    </div>
  );
}
