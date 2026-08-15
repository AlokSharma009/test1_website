import React, { useState } from 'react';
import { Sparkles, Gift, CheckCircle } from 'lucide-react';
import { ROMANTIC_VOUCHERS } from '../utils/milestoneData';
import confetti from 'canvas-confetti';

export default function LoveScratchers() {
  const [revealedIds, setRevealedIds] = useState([]);

  const handleReveal = (id) => {
    if (!revealedIds.includes(id)) {
      setRevealedIds((prev) => [...prev, id]);
      confetti({
        particleCount: 25,
        spread: 40,
        origin: { y: 0.7 }
      });
    }
  };

  const revealAll = () => {
    setRevealedIds(ROMANTIC_VOUCHERS.map((v) => v.id));
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  return (
    <section>
      <div className="section-header">
        <p className="section-tag">Interactive Romance</p>
        <h2 className="section-title">Milestone Love Vouchers</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.925rem', marginTop: '0.35rem' }}>
          Tap each card below to scratch & reveal romantic date perks you can redeem together!
        </p>
      </div>

      <div className="vouchers-grid">
        {ROMANTIC_VOUCHERS.map((v) => {
          const isRevealed = revealedIds.includes(v.id);

          return (
            <div
              key={v.id}
              className={`voucher-card ${isRevealed ? 'revealed' : ''}`}
              onClick={() => handleReveal(v.id)}
            >
              {!isRevealed ? (
                <div className="voucher-scratch-overlay">
                  <div style={{ fontSize: '2rem' }}>🎁</div>
                  <strong style={{ color: 'var(--accent-gold)', fontSize: '1rem' }}>
                    Tap to Scratch & Reveal
                  </strong>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>
                    Voucher #{v.id}
                  </span>
                </div>
              ) : (
                <div className="voucher-revealed-content">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '1.8rem' }}>{v.icon}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: 'var(--accent-rose)', fontWeight: 600 }}>
                      <CheckCircle size={14} /> Unlocked
                    </span>
                  </div>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: 'var(--text-main)', marginTop: '0.3rem' }}>
                    {v.title}
                  </h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
                    {v.perk}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
        <button className="btn btn-secondary" onClick={revealAll} style={{ fontSize: '0.85rem' }}>
          <Sparkles size={14} />
          <span>Unlock All Vouchers</span>
        </button>
      </div>
    </section>
  );
}
