import React from 'react';
import { Heart, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function SurpriseEnvelopeModal({
  isOpen,
  partner1,
  partner2,
  monthsCount,
  onOpen
}) {
  if (!isOpen) return null;

  const handleUnseal = () => {
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.5 },
      colors: ['#c92a4e', '#e6c594', '#f77f98', '#ffffff']
    });
    onOpen();
  };

  return (
    <div className="modal-backdrop" style={{ background: 'rgba(10, 3, 8, 0.92)' }}>
      <div className="modal-dialog surprise-wrapper" style={{ background: '#1c0a17', border: '2px solid var(--border-subtle)', maxWidth: '460px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--accent-gold)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>
          <Sparkles size={14} />
          <span>Romantic Delivery</span>
        </div>

        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.85rem', color: 'var(--text-main)', margin: '0.2rem 0' }}>
          Dearest {partner2},
        </h2>

        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
          <strong>{partner1}</strong> has prepared a special surprise celebration to commemorate your{' '}
          <span style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>
            {monthsCount}-Month Milestone
          </span>{' '}
          together.
        </p>

        <div style={{ margin: '1.5rem 0' }}>
          <button
            className="wax-seal-btn"
            onClick={handleUnseal}
            title="Tap to unseal our celebration"
            aria-label="Unseal Our Celebration"
          >
            <Heart size={36} fill="#fff" />
          </button>
        </div>

        <p style={{ fontSize: '0.85rem', color: 'var(--accent-gold)', fontWeight: 600 }}>
          Tap the Wax Seal to Open Your Milestone Celebration ✨
        </p>
      </div>
    </div>
  );
}
