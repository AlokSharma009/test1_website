import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, Award, Scroll, Gift } from 'lucide-react';

export default function HeroCelebration({
  partner1,
  partner2,
  monthsCount,
  startDate,
  milestoneInfo,
  onOpenCertificate,
  onScrollToLetter
}) {
  const [timePassed, setTimePassed] = useState({
    months: Math.floor(monthsCount),
    days: Math.round(monthsCount * 30.4375) % 30,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  // Calculate live ticking time if start date is provided
  useEffect(() => {
    const updateTimer = () => {
      let start;
      if (startDate) {
        start = new Date(startDate);
      } else {
        // Fallback using months count from now
        start = new Date();
        start.setMonth(start.getMonth() - monthsCount);
      }

      const now = new Date();
      const diffMs = Math.max(0, now - start);

      const totalSeconds = Math.floor(diffMs / 1000);
      const totalMinutes = Math.floor(totalSeconds / 60);
      const totalHours = Math.floor(totalMinutes / 60);
      const totalDays = Math.floor(totalHours / 24);

      // Approximate months and remaining days
      const months = Math.floor(totalDays / 30.4375);
      const days = Math.floor(totalDays % 30.4375);
      const hours = totalHours % 24;
      const minutes = totalMinutes % 60;
      const seconds = totalSeconds % 60;

      setTimePassed({
        months,
        days,
        hours,
        minutes,
        seconds
      });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [startDate, monthsCount]);

  // Confetti celebration blast
  const triggerConfettiBlast = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#c92a4e', '#e6c594', '#f77f98', '#ffffff', '#ffd166']
    });

    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#e6c594', '#ff4b72']
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#e6c594', '#ff4b72']
      });
    }, 250);
  };

  return (
    <section className="hero-section">
      {/* Milestone Badge Pill */}
      <div className="milestone-badge-pill">
        <Sparkles size={14} />
        <span>{milestoneInfo.badge}</span>
      </div>

      {/* Romantic Main Headline */}
      <h1 className="hero-title">
        Happy {milestoneInfo.month >= 12 && milestoneInfo.month % 12 === 0 ? `${milestoneInfo.month / 12} Year` : `${milestoneInfo.month} Months`} Together,{' '}
        <span className="hero-couple-names">{partner1} & {partner2}</span> 💕
      </h1>

      {/* Romantic Subtitle & Quote */}
      <p className="hero-subtitle">
        "{milestoneInfo.themeQuote}"
      </p>

      {/* Action Buttons */}
      <div className="hero-actions">
        <button className="btn btn-primary" onClick={triggerConfettiBlast}>
          <Sparkles size={16} />
          <span>Celebrate Our Love 🎉</span>
        </button>
        <button className="btn btn-gold" onClick={onOpenCertificate}>
          <Award size={16} />
          <span>View Love Certificate</span>
        </button>
        <button className="btn btn-secondary" onClick={onScrollToLetter}>
          <Scroll size={16} />
          <span>Read Our Letter</span>
        </button>
      </div>

      {/* Live Precision Stopwatch */}
      <div className="time-counter-grid">
        <div className="time-card">
          <span className="time-num">{timePassed.months}</span>
          <span className="time-label">Months</span>
        </div>
        <div className="time-card">
          <span className="time-num">{timePassed.days}</span>
          <span className="time-label">Days</span>
        </div>
        <div className="time-card">
          <span className="time-num">{String(timePassed.hours).padStart(2, '0')}</span>
          <span className="time-label">Hours</span>
        </div>
        <div className="time-card">
          <span className="time-num">{String(timePassed.minutes).padStart(2, '0')}</span>
          <span className="time-label">Minutes</span>
        </div>
        <div className="time-card">
          <span className="time-num" style={{ color: 'var(--accent-rose)' }}>
            {String(timePassed.seconds).padStart(2, '0')}
          </span>
          <span className="time-label">Seconds</span>
        </div>
      </div>
    </section>
  );
}
