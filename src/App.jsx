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
import SpotifySongPicker from './components/SpotifySongPicker';
import AudioPlayerBar from './components/AudioPlayerBar';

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
  const [currentTrack, setCurrentTrack] = useState(null); // Spotify track currently selected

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
      if (params.isSurprise) setIsSurpriseOpen(true);
    }
  }, []);

  // Apply theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', relationshipData.theme);
  }, [relationshipData.theme]);

  // Audio Controls
  const handleToggleAudio = () => {
    const playing = romanceAudio.toggle();
    setIsAudioPlaying(playing);
  };

  const handleStartMusic = (src = null) => {
    romanceAudio.start(src);
    setIsAudioPlaying(true);
  };

  const handleSurpriseOpened = () => {
    setIsSurpriseOpen(false);
    handleStartMusic(currentTrack?.previewUrl || null);
  };

  // When a Spotify track is selected from the picker
  const handleTrackSelect = (track) => {
    setCurrentTrack(track);
    if (track.previewUrl) {
      romanceAudio.switchTrack(track.previewUrl);
      setIsAudioPlaying(true);
    } else {
      // No preview available — reset to local file
      romanceAudio.stop();
      setIsAudioPlaying(false);
      alert(`"${track.name}" does not have a Spotify preview available.\nTry searching for a different song or use your local music.mp3 file.`);
    }

    romanceAudio.onEnd(() => setIsAudioPlaying(false));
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

      {/* Navbar */}
      <Navbar
        isAudioPlaying={isAudioPlaying}
        onToggleAudio={handleToggleAudio}
        onOpenSettings={() => setIsSetupOpen(true)}
        onOpenShare={() => setIsShareOpen(true)}
        currentTheme={relationshipData.theme}
        onChangeTheme={(newTheme) => setRelationshipData((prev) => ({ ...prev, theme: newTheme }))}
      />

      {/* Main Content */}
      <main className="main-content" style={{ paddingBottom: '8rem' }}>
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
        fontSize: '0.875rem',
        marginBottom: '4rem' // Space for AudioPlayerBar
      }}>
        <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', marginBottom: '0.5rem' }}>
          Crafted with endless <Heart size={15} color="#ff4b72" fill="#ff4b72" /> for lovers everywhere
        </p>
        <p style={{ color: 'var(--text-dim)', fontSize: '0.78rem' }}>
          ForeverUs v0.2 • Spotify Song Search • Vercel Ready
        </p>
      </footer>

      {/* Persistent Audio Player Bar (always visible at the bottom) */}
      <AudioPlayerBar
        track={currentTrack}
        isPlaying={isAudioPlaying}
        onToggle={handleToggleAudio}
        onOpenPicker={() => setIsSongPickerOpen(true)}
      />

      {/* Modals */}
      <SetupModal
        isOpen={isSetupOpen}
        onClose={() => setIsSetupOpen(false)}
        initialData={relationshipData}
        onSave={(updated) => setRelationshipData((prev) => ({ ...prev, ...updated }))}
      />

      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        data={relationshipData}
      />

      <LoveCertificate
        isOpen={isCertificateOpen}
        onClose={() => setIsCertificateOpen(false)}
        partner1={relationshipData.partner1}
        partner2={relationshipData.partner2}
        milestoneInfo={milestoneInfo}
        startDate={relationshipData.startDate}
      />

      <SurpriseEnvelopeModal
        isOpen={isSurpriseOpen}
        partner1={relationshipData.partner1}
        partner2={relationshipData.partner2}
        monthsCount={relationshipData.months}
        onOpen={handleSurpriseOpened}
      />

      {/* Spotify Song Picker */}
      <SpotifySongPicker
        isOpen={isSongPickerOpen}
        onClose={() => setIsSongPickerOpen(false)}
        currentTrack={currentTrack}
        onTrackSelect={handleTrackSelect}
      />
    </div>
  );
}
