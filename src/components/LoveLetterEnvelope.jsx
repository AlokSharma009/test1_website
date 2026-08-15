import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, Send, Volume2 } from 'lucide-react';

export default function LoveLetterEnvelope({
  partner1,
  partner2,
  milestoneInfo,
  customNote,
  onPlayMusic
}) {
  const [displayedText, setDisplayedText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  const fullLetter = customNote
    ? `${milestoneInfo.letterText}\n\nPS (Special Note from ${partner1}):\n"${customNote}"`
    : milestoneInfo.letterText;

  // Typewriter effect on initial render
  useEffect(() => {
    setDisplayedText('');
    setIsTypingComplete(false);
    let index = 0;
    const speed = 12; // ms per character

    const timer = setInterval(() => {
      if (index < fullLetter.length) {
        setDisplayedText((prev) => prev + fullLetter.charAt(index));
        index++;
      } else {
        setIsTypingComplete(true);
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [fullLetter]);

  const showFullInstantly = () => {
    setDisplayedText(fullLetter);
    setIsTypingComplete(true);
  };

  return (
    <section id="love-letter-section" className="letter-section">
      <div className="section-header">
        <p className="section-tag">A Message from the Heart</p>
        <h2 className="section-title">Our Milestone Love Letter</h2>
      </div>

      <div className="envelope-wrapper">
        <div className="letter-seal">
          <Heart size={20} fill="#f7d59c" />
        </div>

        <div className="letter-content">
          {displayedText}
          {!isTypingComplete && (
            <span style={{ display: 'inline-block', width: '8px', height: '1.2em', background: '#9b111e', marginLeft: '2px', verticalAlign: 'text-bottom', animation: 'fadeIn 0.6s infinite alternate' }} />
          )}
        </div>

        <div className="letter-signature">
          Forever & Always, {partner1} 💕
        </div>

        <div style={{ marginTop: '2rem', display: 'flex', flexWrap: 'wrap', gap: '0.8rem', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #ebdccb', paddingTop: '1.25rem' }}>
          {!isTypingComplete ? (
            <button
              onClick={showFullInstantly}
              style={{ background: 'transparent', border: 'none', color: '#9b111e', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600, textDecoration: 'underline' }}
            >
              Reveal All Instantly
            </button>
          ) : (
            <span style={{ fontSize: '0.85rem', color: '#7a5a69', fontStyle: 'italic' }}>
              Written with infinite love & devotion
            </span>
          )}

          <button
            onClick={onPlayMusic}
            className="btn"
            style={{ background: '#9b111e', color: '#fff', fontSize: '0.85rem', padding: '0.4rem 0.9rem' }}
          >
            <Volume2 size={14} />
            <span>Play Background Melody</span>
          </button>
        </div>
      </div>
    </section>
  );
}
