import React, { useState } from 'react';
import { X, Heart, Calendar, Clock, Sparkles, Music, Music2 } from 'lucide-react';

export default function SetupModal({
  isOpen,
  onClose,
  initialData,
  currentTrack,
  onOpenSongPicker,
  onSave
}) {
  const [formData, setFormData] = useState({
    partner1: initialData.partner1 || 'Alex',
    partner2: initialData.partner2 || 'Sam',
    months: initialData.months || 6,
    startDate: initialData.startDate || '',
    theme: initialData.theme || 'velvet',
    customNote: initialData.customNote || ''
  });

  const [inputMode, setInputMode] = useState(initialData.startDate ? 'date' : 'months');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      months: parseFloat(formData.months) || 1,
      startDate: inputMode === 'date' ? formData.startDate : ''
    });
    onClose();
  };

  const songName = currentTrack ? currentTrack.name : 'Default Romantic Melody (/public/music.mp3)';
  const songArtist = currentTrack ? currentTrack.artist : 'Built-in Audio';

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <button className="btn-icon modal-close-btn" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(201, 42, 78, 0.15)', color: 'var(--accent-primary)', marginBottom: '0.5rem' }}>
            <Heart size={24} fill="currentColor" />
          </div>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: 'var(--text-main)' }}>
            Customize Your Celebration
          </h3>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            Enter your details and pick the song that will play when sharing with your partner.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Couple Names */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Your Name (Partner 1)</label>
              <input
                type="text"
                className="form-input"
                value={formData.partner1}
                onChange={(e) => setFormData({ ...formData, partner1: e.target.value })}
                placeholder="e.g. Alex"
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Partner's Name (Partner 2)</label>
              <input
                type="text"
                className="form-input"
                value={formData.partner2}
                onChange={(e) => setFormData({ ...formData, partner2: e.target.value })}
                placeholder="e.g. Sam"
                required
              />
            </div>
          </div>

          {/* Duration Mode Switch */}
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', background: 'rgba(255,255,255,0.04)', padding: '4px', borderRadius: 'var(--radius-pill)' }}>
            <button
              type="button"
              className={`btn ${inputMode === 'months' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ flex: 1, padding: '0.45rem', fontSize: '0.85rem' }}
              onClick={() => setInputMode('months')}
            >
              Enter by Months
            </button>
            <button
              type="button"
              className={`btn ${inputMode === 'date' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ flex: 1, padding: '0.45rem', fontSize: '0.85rem' }}
              onClick={() => setInputMode('date')}
            >
              Exact Start Date
            </button>
          </div>

          {inputMode === 'months' ? (
            <div className="form-group">
              <label className="form-label">Number of Months Together</label>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <input
                  type="number"
                  min="1"
                  max="600"
                  step="1"
                  className="form-input"
                  value={formData.months}
                  onChange={(e) => setFormData({ ...formData, months: e.target.value })}
                  required
                />
                {/* Quick select pills */}
                <div style={{ display: 'flex', gap: '0.35rem' }}>
                  {[1, 3, 6, 12, 24].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setFormData({ ...formData, months: m })}
                      className="btn btn-secondary"
                      style={{ padding: '0.3rem 0.6rem', fontSize: '0.78rem' }}
                    >
                      {m}m
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="form-group">
              <label className="form-label">Relationship Start Date</label>
              <input
                type="date"
                className="form-input"
                value={formData.startDate}
                onChange={(e) => {
                  const dateVal = e.target.value;
                  if (dateVal) {
                    const diffDays = Math.max(0, (new Date() - new Date(dateVal)) / (1000 * 60 * 60 * 24));
                    const approxMonths = Math.max(1, Math.round(diffDays / 30.4375));
                    setFormData({ ...formData, startDate: dateVal, months: approxMonths });
                  }
                }}
                required
              />
            </div>
          )}

          {/* Dedicated Background Song Section */}
          <div className="form-group">
            <label className="form-label">Background Song (Plays on Site & Shared Links)</label>
            <div style={{
              padding: '0.85rem 1rem',
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-sm)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
                {currentTrack?.albumArt ? (
                  <img
                    src={currentTrack.albumArt}
                    alt="Cover"
                    style={{ width: '38px', height: '38px', borderRadius: '6px', objectFit: 'cover', flexShrink: 0 }}
                  />
                ) : (
                  <div style={{
                    width: '38px', height: '38px', borderRadius: '6px',
                    background: 'rgba(201, 42, 78, 0.2)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', flexShrink: 0
                  }}>
                    <Music size={18} color="var(--accent-rose)" />
                  </div>
                )}
                <div style={{ minWidth: 0 }}>
                  <div style={{
                    fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-main)',
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
                  }}>
                    {songName}
                  </div>
                  <div style={{
                    fontSize: '0.75rem', color: 'var(--text-muted)',
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
                  }}>
                    {songArtist}
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  onOpenSongPicker();
                }}
                style={{ padding: '0.35rem 0.8rem', fontSize: '0.8rem', flexShrink: 0 }}
              >
                <Music2 size={13} />
                <span>Select Song</span>
              </button>
            </div>
            <span style={{ fontSize: '0.74rem', color: 'var(--text-dim)', marginTop: '3px' }}>
              💡 This song will automatically play when your partner opens their surprise link!
            </span>
          </div>

          {/* Theme Selection */}
          <div className="form-group">
            <label className="form-label">Aesthetic Theme</label>
            <select
              className="form-select"
              value={formData.theme}
              onChange={(e) => setFormData({ ...formData, theme: e.target.value })}
            >
              <option value="velvet">Velvet Romance (Burgundy & Rose Gold)</option>
              <option value="midnight">Midnight Starlight (Deep Navy & Stardust)</option>
              <option value="sunset">Sunset Serenade (Warm Peach & Amber)</option>
            </select>
          </div>

          {/* Optional Personal Note */}
          <div className="form-group">
            <label className="form-label">Personal Note / Secret Message (Optional)</label>
            <textarea
              className="form-textarea"
              rows={3}
              value={formData.customNote}
              onChange={(e) => setFormData({ ...formData, customNote: e.target.value })}
              placeholder="Write a custom love note that appears at the bottom of the love letter..."
            />
          </div>

          <div style={{ marginTop: '1.75rem', display: 'flex', gap: '0.75rem' }}>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
              <Sparkles size={16} />
              <span>Apply & Celebrate</span>
            </button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
