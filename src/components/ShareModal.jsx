import React, { useState } from 'react';
import { X, Copy, Check, Share2, MessageCircle, Heart, Music } from 'lucide-react';
import { generateShareUrl } from '../utils/shareUrl';

export default function ShareModal({
  isOpen,
  onClose,
  data
}) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const shareUrl = generateShareUrl(data);
  const songInfo = data.selectedSong ? ` with our song "${data.selectedSong.name}"` : '';
  const shareText = `💕 I created a special romantic celebration for our ${data.months}-month milestone together${songInfo}! Open your surprise here: ${shareUrl}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (e) {
      console.warn("Clipboard write failed", e);
    }
  };

  const shareOnWhatsApp = () => {
    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    window.open(waUrl, '_blank');
  };

  const shareOnTelegram = () => {
    const tgUrl = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(`A romantic milestone surprise for you 💕`)}`;
    window.open(tgUrl, '_blank');
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '480px' }}>
        <button className="btn-icon modal-close-btn" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(230, 197, 148, 0.15)', color: 'var(--accent-gold)', marginBottom: '0.5rem' }}>
            <Share2 size={22} />
          </div>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: 'var(--text-main)' }}>
            Share the Surprise Link
          </h3>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            Send this special link to <strong>{data.partner2}</strong>. When opened, it will greet them with an interactive unsealing experience and play your chosen song!
          </p>

          {data.selectedSong && (
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
              marginTop: '0.75rem', padding: '0.35rem 0.8rem', borderRadius: 'var(--radius-pill)',
              background: 'rgba(201, 42, 78, 0.15)', border: '1px solid var(--border-subtle)',
              fontSize: '0.8rem', color: 'var(--accent-rose)'
            }}>
              <Music size={13} />
              <span>Includes Song: <strong>{data.selectedSong.name}</strong></span>
            </div>
          )}
        </div>

        {/* Link Input Box */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
          <input
            type="text"
            readOnly
            value={shareUrl}
            className="form-input"
            style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}
          />
          <button
            className={`btn ${copied ? 'btn-gold' : 'btn-primary'}`}
            onClick={handleCopy}
            style={{ minWidth: '100px' }}
          >
            {copied ? (
              <>
                <Check size={16} />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy size={16} />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Direct Social Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <button
            className="btn btn-secondary"
            onClick={shareOnWhatsApp}
            style={{ width: '100%', justifyContent: 'center' }}
          >
            <MessageCircle size={16} color="#25D366" />
            <span>Send via WhatsApp</span>
          </button>
          <button
            className="btn btn-secondary"
            onClick={shareOnTelegram}
            style={{ width: '100%', justifyContent: 'center' }}
          >
            <Heart size={16} color="#0088cc" />
            <span>Send via Telegram / Message</span>
          </button>
        </div>
      </div>
    </div>
  );
}
