import React, { useState } from 'react';
import { Download, Sparkles, X, Heart, CheckCircle2 } from 'lucide-react';
import { exportCertificateAsPng } from '../utils/certificateExporter';

export default function LoveCertificate({
  isOpen,
  onClose,
  partner1,
  partner2,
  milestoneInfo,
  startDate
}) {
  const [isExporting, setIsExporting] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!isOpen) return null;

  const handleDownload = async () => {
    setIsExporting(true);
    const cleanP1 = partner1.replace(/\s+/g, '-');
    const cleanP2 = partner2.replace(/\s+/g, '-');
    const filename = `ForeverUs-Certificate-${cleanP1}-${cleanP2}-${milestoneInfo.month}-Months.png`;

    const success = await exportCertificateAsPng('printable-love-certificate', filename);
    setIsExporting(false);
    if (success) {
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    }
  };

  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-dialog"
        style={{ maxWidth: '880px', padding: '1.5rem', background: '#11070e' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="btn-icon modal-close-btn"
          onClick={onClose}
          aria-label="Close Certificate Modal"
        >
          <X size={18} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: 'var(--accent-gold)' }}>
            Official Milestone Certificate
          </h3>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            A personalized keepsake celebrating your shared journey. Save or print in high resolution!
          </p>
        </div>

        {/* The Certificate Canvas Frame (Export Target) */}
        <div id="printable-love-certificate" className="certificate-frame">
          <div className="cert-corner-ornament cert-corner-tl"></div>
          <div className="cert-corner-ornament cert-corner-tr"></div>
          <div className="cert-corner-ornament cert-corner-bl"></div>
          <div className="cert-corner-ornament cert-corner-br"></div>

          <div className="cert-header">
            <p className="cert-title-small">Official Registry of Everlasting Devotion</p>
            <h2 className="cert-title-main">CERTIFICATE OF LOVE</h2>
            <div style={{ width: '80px', height: '2px', background: '#c9a050', margin: '0.5rem auto' }} />
          </div>

          <div className="cert-body">
            <p className="cert-text-present">This milestone is lovingly conferred upon</p>
            
            <div className="cert-names">
              {partner1} & {partner2}
            </div>

            <p className="cert-milestone-text">
              In glorious celebration of reaching their <span style={{ color: '#9b111e' }}>{milestoneInfo.subtitle}</span> milestone.
            </p>

            <p style={{ fontSize: '0.92rem', color: '#4a3440', maxWidth: '600px', lineHeight: 1.6 }}>
              Recognizing every shared laugh, whispered dream, gentle kiss, and unshakeable bond formed throughout this extraordinary chapter.
            </p>

            <p className="cert-vow">
              "{milestoneInfo.vows}"
            </p>
          </div>

          <div className="cert-footer">
            <div className="cert-sign-line">
              {partner1}
              <br />
              <span style={{ fontSize: '0.65rem', color: '#7a5a69' }}>PARTNER ONE</span>
            </div>

            <div className="cert-seal-badge">
              <div className="cert-wax-stamp">
                <Heart size={28} fill="#f7d59c" />
              </div>
              <span style={{ fontSize: '0.7rem', color: '#7a5a69', fontWeight: 700, letterSpacing: '0.05em' }}>
                {currentDate}
              </span>
            </div>

            <div className="cert-sign-line">
              {partner2}
              <br />
              <span style={{ fontSize: '0.65rem', color: '#7a5a69' }}>PARTNER TWO</span>
            </div>
          </div>
        </div>

        {/* Certificate Actions */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
          <button
            className="btn btn-gold"
            onClick={handleDownload}
            disabled={isExporting}
          >
            {isExporting ? (
              <span>Generating HD Image...</span>
            ) : downloadSuccess ? (
              <>
                <CheckCircle2 size={16} />
                <span>Downloaded Successfully!</span>
              </>
            ) : (
              <>
                <Download size={16} />
                <span>Download as Image (PNG)</span>
              </>
            )}
          </button>

          <button className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
