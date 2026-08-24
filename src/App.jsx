import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroCelebration from './components/HeroCelebration';
import LoveStatsGrid from './components/LoveStatsGrid';
import LoveLetterEnvelope from './components/LoveLetterEnvelope';
import LoveCertificate from './components/LoveCertificate';
import LoveScratchers from './components/LoveScratchers';
import NextMilestoneCountdown from './components/NextMilestoneCountdown';
import MemoryTimeline from './components/MemoryTimeline';
import SetupModal from './components/SetupModal';
import ShareModal from './components/ShareModal';
import SurpriseEnvelopeModal from './components/SurpriseEnvelopeModal';
import RomanticCanvas from './components/RomanticCanvas';
import SongSelectorModal from './components/SongSelectorModal';

import { getMilestoneInfo } from './utils/milestoneData';
import { romanceAudio } from './utils/audioSynth';
import { getShareParams } from './utils/shareUrl';
import { Heart } from 'lucide-react';

export default function App() {
  const [relationshipData, setRelationshipData] = useState({
    partner1: 'Alex',
    partner2: 'Sam',
    months: 6,
    startDate: '',
    theme: 'velvet',
    vibe: 'romantic',
    customNote: ''
  });

  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isSetupOpen, setIsSetupOpen] = useState(false);
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isSurpriseOpen, setIsSurpriseOpen] = useState(false);
  const [isSongPickerOpen, setIsSongPickerOpen] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(null);

  // Sync playing state listener with audio engine
  useEffect(() => {
    romanceAudio.onPlayStateChange((playing) => {
      setIsAudioPlaying(playing);
    });
  }, []);

  // Initialize from URL parameters if available (e.g. when shared by a partner)
  useEffect(() => {
    const params = getShareParams();
    if (params) {
      setRelationshipData((prev) => ({
        ...prev,
        partner1: params.partner1 || prev.partner1,
        partner2: params.partner2 || prev.partner2,
        months: params.months || prev.months,
        startDate: params.startDate || prev.startDate,
        theme: params.theme || prev.theme,
        vibe: params.vibe || prev.vibe,
        customNote: params.customNote || prev.customNote
      }));

      // Set the shared song if present
      if (params.selectedSong) {
        setCurrentTrack(params.selectedSong);
      }

      if (params.isSurprise) {
        setIsSurpriseOpen(true);
      }
    }
  }, []);

  // Apply theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', relationshipData.theme);
  }, [relationshipData.theme]);

  // Audio Controls
  const handleToggleAudio = () => {
    romanceAudio.toggle();
  };

  const handleStartMusic = (src = null) => {
    romanceAudio.start(src);
  };

  const handleSurpriseOpened = () => {
    setIsSurpriseOpen(false);
    handleStartMusic(currentTrack?.previewUrl || null);
  };

  // When a track is chosen from SongSelectorModal (search, full upload, or URL)
  const handleTrackSelect = (track) => {
    setCurrentTrack(track);
    if (track.previewUrl) {
      romanceAudio.switchTrack(track.previewUrl);
    }
  };

  const handleScrollToLetter = () => {
    const el = document.getElementById('love-letter-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const milestoneInfo = getMilestoneInfo(
    relationshipData.months,
    relationshipData.partner1,
    relationshipData.partner2
  );

  return (
    <div className="app-container">
      {/* Background Canvas */}
      <RomanticCanvas theme={relationshipData.theme} />

      {/* Navbar with integrated top-right Audio Popover */}
      <Navbar
        isAudioPlaying={isAudioPlaying}
        onToggleAudio={handleToggleAudio}
        currentTrack={currentTrack}
        onOpenSongPicker={() => setIsSongPickerOpen(true)}
        onOpenSettings={() => setIsSetupOpen(true)}
        onOpenShare={() => setIsShareOpen(true)}
        currentTheme={relationshipData.theme}
        onChangeTheme={(newTheme) => setRelationshipData((prev) => ({ ...prev, theme: newTheme }))}
      />

      {/* Main Content */}
      <main className="main-content">
        <HeroCelebration
          partner1={relationshipData.partner1}
          partner2={relationshipData.partner2}
          monthsCount={relationshipData.months}
          startDate={relationshipData.startDate}
          milestoneInfo={milestoneInfo}
          onOpenCertificate={() => setIsCertificateOpen(true)}
          onScrollToLetter={handleScrollToLetter}
        />

        <LoveStatsGrid
          monthsCount={relationshipData.months}
          startDate={relationshipData.startDate}
        />

        <LoveLetterEnvelope
          partner1={relationshipData.partner1}
          partner2={relationshipData.partner2}
          milestoneInfo={milestoneInfo}
          customNote={relationshipData.customNote}
          onPlayMusic={() => handleStartMusic(currentTrack?.previewUrl || null)}
        />

        <MemoryTimeline
          monthsCount={relationshipData.months}
          partner1={relationshipData.partner1}
          partner2={relationshipData.partner2}
        />

        <LoveScratchers />

        <NextMilestoneCountdown
          monthsCount={relationshipData.months}
          startDate={relationshipData.startDate}
          partner1={relationshipData.partner1}
          partner2={relationshipData.partner2}
        />
      </main>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid var(--border-subtle)',
        padding: '2.5rem 1.5rem',
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: '0.875rem'
      }}>
        <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', marginBottom: '0.5rem' }}>
          Crafted with endless <Heart size={15} color="#ff4b72" fill="#ff4b72" /> for lovers everywhere
        </p>
        <p style={{ color: 'var(--text-dim)', fontSize: '0.78rem' }}>
          ForeverUs • Romantic Milestone Celebration
        </p>
      </footer>

      {/* Edit / Setup Modal with Integrated Song Selection */}
      <SetupModal
        isOpen={isSetupOpen}
        onClose={() => setIsSetupOpen(false)}
        initialData={relationshipData}
        currentTrack={currentTrack}
        onOpenSongPicker={() => setIsSongPickerOpen(true)}
        onSave={(updated) => setRelationshipData((prev) => ({ ...prev, ...updated }))}
      />

      {/* Share Surprise Modal */}
      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        data={{ ...relationshipData, selectedSong: currentTrack }}
      />

      {/* Certificate Modal */}
      <LoveCertificate
        isOpen={isCertificateOpen}
        onClose={() => setIsCertificateOpen(false)}
        partner1={relationshipData.partner1}
        partner2={relationshipData.partner2}
        milestoneInfo={milestoneInfo}
        startDate={relationshipData.startDate}
      />

      {/* Interactive Surprise Envelope when opened via share link */}
      <SurpriseEnvelopeModal
        isOpen={isSurpriseOpen}
        partner1={relationshipData.partner1}
        partner2={relationshipData.partner2}
        monthsCount={relationshipData.months}
        currentTrack={currentTrack}
        onOpen={handleSurpriseOpened}
      />

      {/* Song Selector Modal (Search, Upload Full MP3, or Audio URL) */}
      <SongSelectorModal
        isOpen={isSongPickerOpen}
        onClose={() => setIsSongPickerOpen(false)}
        currentTrack={currentTrack}
        onTrackSelect={handleTrackSelect}
      />
    </div>
  );
}
