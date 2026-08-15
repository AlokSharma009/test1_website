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

import { getMilestoneInfo } from './utils/milestoneData';
import { romanceAudio } from './utils/audioSynth';
import { getShareParams } from './utils/shareUrl';
import { Heart, Sparkles } from 'lucide-react';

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

      if (params.isSurprise) {
        setIsSurpriseOpen(true);
      }
    }
  }, []);

  // Update theme data-attribute on root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', relationshipData.theme);
  }, [relationshipData.theme]);

  // Audio Toggle
  const handleToggleAudio = () => {
    const playing = romanceAudio.toggle();
    setIsAudioPlaying(playing);
  };

  const handleStartMusic = () => {
    romanceAudio.start();
    setIsAudioPlaying(true);
  };

  const handleSurpriseOpened = () => {
    setIsSurpriseOpen(false);
    handleStartMusic();
  };

  const handleScrollToLetter = () => {
    const el = document.getElementById('love-letter-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const milestoneInfo = getMilestoneInfo(
    relationshipData.months,
    relationshipData.partner1,
    relationshipData.partner2
  );

  return (
    <div className="app-container">
      {/* Background Floating Hearts & Star Canvas */}
      <RomanticCanvas theme={relationshipData.theme} />

      {/* Navigation Header */}
      <Navbar
        isAudioPlaying={isAudioPlaying}
        onToggleAudio={handleToggleAudio}
        onOpenSettings={() => setIsSetupOpen(true)}
        onOpenShare={() => setIsShareOpen(true)}
        currentTheme={relationshipData.theme}
        onChangeTheme={(newTheme) => setRelationshipData((prev) => ({ ...prev, theme: newTheme }))}
      />

      {/* Main Experience Showcase */}
      <main className="main-content">
        {/* Hero Section */}
        <HeroCelebration
          partner1={relationshipData.partner1}
          partner2={relationshipData.partner2}
          monthsCount={relationshipData.months}
          startDate={relationshipData.startDate}
          milestoneInfo={milestoneInfo}
          onOpenCertificate={() => setIsCertificateOpen(true)}
          onScrollToLetter={handleScrollToLetter}
        />

        {/* Calculated Devotion Stats */}
        <LoveStatsGrid
          monthsCount={relationshipData.months}
          startDate={relationshipData.startDate}
        />

        {/* Dynamic Typewritten Love Letter */}
        <LoveLetterEnvelope
          partner1={relationshipData.partner1}
          partner2={relationshipData.partner2}
          milestoneInfo={milestoneInfo}
          customNote={relationshipData.customNote}
          onPlayMusic={handleStartMusic}
        />

        {/* Milestone Memory Timeline */}
        <MemoryTimeline
          monthsCount={relationshipData.months}
          partner1={relationshipData.partner1}
          partner2={relationshipData.partner2}
        />

        {/* Scratch-off Romantic Date Vouchers */}
        <LoveScratchers />

        {/* Next Milestone Countdown */}
        <NextMilestoneCountdown
          monthsCount={relationshipData.months}
          startDate={relationshipData.startDate}
          partner1={relationshipData.partner1}
          partner2={relationshipData.partner2}
        />
      </main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border-subtle)', padding: '2.5rem 1.5rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
        <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', marginBottom: '0.5rem' }}>
          Crafted with endless <Heart size={15} color="#ff4b72" fill="#ff4b72" /> for lovers everywhere
        </p>
        <p style={{ color: 'var(--text-dim)', fontSize: '0.78rem' }}>
          ForeverUs Milestone Congratulator • Ready to deploy seamlessly on Vercel
        </p>
      </footer>

      {/* Setup / Customization Modal */}
      <SetupModal
        isOpen={isSetupOpen}
        onClose={() => setIsSetupOpen(false)}
        initialData={relationshipData}
        onSave={(updated) => setRelationshipData((prev) => ({ ...prev, ...updated }))}
      />

      {/* Share Surprise Modal */}
      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        data={relationshipData}
      />

      {/* Printable / Downloadable Love Certificate */}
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
        onOpen={handleSurpriseOpened}
      />
    </div>
  );
}
