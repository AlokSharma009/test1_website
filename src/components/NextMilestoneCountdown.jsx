import React, { useState, useEffect } from 'react';
import { Target, Clock, Sparkles } from 'lucide-react';
import { getMilestoneInfo } from '../utils/milestoneData';

export default function NextMilestoneCountdown({ monthsCount, startDate, partner1, partner2 }) {
  // Determine next milestone tier target
  let nextMonthTarget;
  if (monthsCount < 3) nextMonthTarget = 3;
  else if (monthsCount < 6) nextMonthTarget = 6;
  else if (monthsCount < 12) nextMonthTarget = 12;
  else if (monthsCount < 18) nextMonthTarget = 18;
  else if (monthsCount < 24) nextMonthTarget = 24;
  else if (monthsCount < 36) nextMonthTarget = 36;
  else nextMonthTarget = Math.ceil(monthsCount / 12) * 12;

  const nextInfo = getMilestoneInfo(nextMonthTarget, partner1, partner2);

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calcNext = () => {
      let baseDate;
      if (startDate) {
        baseDate = new Date(startDate);
      } else {
        baseDate = new Date();
        baseDate.setMonth(baseDate.getMonth() - monthsCount);
      }

      // Add target months to the start date
      const targetDate = new Date(baseDate);
      targetDate.setMonth(targetDate.getMonth() + nextMonthTarget);

      const now = new Date();
      const diffMs = Math.max(0, targetDate - now);

      const totalSec = Math.floor(diffMs / 1000);
      const days = Math.floor(totalSec / (3600 * 24));
      const hours = Math.floor((totalSec % (3600 * 24)) / 3600);
      const minutes = Math.floor((totalSec % 3600) / 60);
      const seconds = totalSec % 60;

      setTimeLeft({ days, hours, minutes, seconds });
    };

    calcNext();
    const interval = setInterval(calcNext, 1000);
    return () => clearInterval(interval);
  }, [monthsCount, startDate, nextMonthTarget]);

  return (
    <section>
      <div className="section-header">
        <p className="section-tag">Looking Ahead</p>
        <h2 className="section-title">The Next Horizon</h2>
      </div>

      <div className="glass-panel" style={{ padding: '2.25rem 2rem', textAlign: 'center', maxWidth: '750px', margin: '0 auto' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-gold)', fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.5rem' }}>
          <Sparkles size={16} />
          <span>Upcoming Target: {nextInfo.subtitle}</span>
        </div>

        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: 'var(--text-main)', marginBottom: '0.75rem' }}>
          {nextInfo.badge}
        </h3>

        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: '520px', margin: '0 auto 1.75rem' }}>
          Every passing second brings us closer to our next majestic chapter of endless devotion.
        </p>

        {/* Countdown Tickers */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <div className="time-card" style={{ minWidth: '100px', padding: '1rem' }}>
            <span className="time-num" style={{ fontSize: '1.8rem' }}>{timeLeft.days}</span>
            <span className="time-label">Days Left</span>
          </div>
          <div className="time-card" style={{ minWidth: '100px', padding: '1rem' }}>
            <span className="time-num" style={{ fontSize: '1.8rem' }}>{String(timeLeft.hours).padStart(2, '0')}</span>
            <span className="time-label">Hours</span>
          </div>
          <div className="time-card" style={{ minWidth: '100px', padding: '1rem' }}>
            <span className="time-num" style={{ fontSize: '1.8rem' }}>{String(timeLeft.minutes).padStart(2, '0')}</span>
            <span className="time-label">Mins</span>
          </div>
          <div className="time-card" style={{ minWidth: '100px', padding: '1rem' }}>
            <span className="time-num" style={{ fontSize: '1.8rem', color: 'var(--accent-rose)' }}>
              {String(timeLeft.seconds).padStart(2, '0')}
            </span>
            <span className="time-label">Secs</span>
          </div>
        </div>
      </div>
    </section>
  );
}
