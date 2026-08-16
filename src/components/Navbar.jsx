import React from 'react';
import { Heart, Share2, Sliders, Palette } from 'lucide-react';
import AudioNavbarDropdown from './AudioNavbarDropdown';

export default function Navbar({
  isAudioPlaying,
  onToggleAudio,
  currentTrack,
  onOpenSongPicker,
  onOpenSettings,
  onOpenShare,
  currentTheme,
  onChangeTheme
}) {
  const nextTheme = () => {
    const themes = ['velvet', 'midnight', 'sunset'];
    const nextIdx = (themes.indexOf(currentTheme) + 1) % themes.length;
    onChangeTheme(themes[nextIdx]);
  };

  const themeLabel = {
    velvet: 'Velvet',
    midnight: 'Midnight',
    sunset: 'Sunset'
  }[currentTheme] || 'Theme';

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#" className="brand" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          <Heart className="brand-icon" size={22} fill="currentColor" />
          <span>ForeverUs</span>
        </a>

        <div className="nav-actions">
          {/* Top-Right Music & Song Selection Dropdown */}
          <AudioNavbarDropdown
            currentTrack={currentTrack}
            isPlaying={isAudioPlaying}
            onTogglePlay={onToggleAudio}
            onOpenSongPicker={onOpenSongPicker}
          />

          {/* Theme Switcher Button */}
          <button
            className="btn btn-secondary"
            onClick={nextTheme}
            title={`Switch Theme (Current: ${themeLabel})`}
            style={{ padding: '0.45rem 0.85rem', fontSize: '0.85rem' }}
          >
            <Palette size={15} />
            <span style={{ display: 'inline' }}>{themeLabel}</span>
          </button>

          {/* Edit Milestone Details */}
          <button
            className="btn btn-secondary"
            onClick={onOpenSettings}
            title="Edit relationship milestone details"
            style={{ padding: '0.45rem 0.85rem', fontSize: '0.85rem' }}
          >
            <Sliders size={15} />
            <span>Edit</span>
          </button>

          {/* Share Surprise */}
          <button
            className="btn btn-primary"
            onClick={onOpenShare}
            style={{ padding: '0.45rem 1rem', fontSize: '0.85rem' }}
          >
            <Share2 size={15} />
            <span>Share</span>
          </button>
        </div>
      </div>
    </header>
  );
}
