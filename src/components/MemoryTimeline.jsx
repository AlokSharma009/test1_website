import React from 'react';
import { Heart, Sparkles, CheckCircle2, Circle } from 'lucide-react';

export default function MemoryTimeline({ monthsCount, partner1, partner2 }) {
  const milestones = [
    {
      month: 1,
      title: "The First Spark & Sweet Butterflies",
      desc: "Our story begins with unforgettable conversations, first glances, and late-night calls."
    },
    {
      month: 3,
      title: "First Season & Inside Jokes",
      desc: "Sharing our favorite playlists, secret nicknames, and discovering how special we are together."
    },
    {
      month: 6,
      title: "The Half-Year Milestone",
      desc: "Six wonderful months of trust, comfort, spontaneous dates, and knowing we found home in each other."
    },
    {
      month: 12,
      title: "1 Full Year of Devotion (365 Days)",
      desc: "A full trip around the sun hand-in-hand. Celebrating all our triumphs and growing stronger every day."
    },
    {
      month: 24,
      title: "Two Years & Unbreakable Bond",
      desc: "Two years of building our dreams together and falling deeper in love with every sunrise."
    }
  ];

  return (
    <section>
      <div className="section-header">
        <p className="section-tag">Our Story</p>
        <h2 className="section-title">Milestone Roadmap</h2>
      </div>

      <div style={{ maxWidth: '780px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.25rem', position: 'relative' }}>
        {milestones.map((item, index) => {
          const isPassed = monthsCount >= item.month;
          const isCurrent = (monthsCount >= item.month && (index === milestones.length - 1 || monthsCount < milestones[index + 1].month));

          return (
            <div
              key={index}
              className="glass-panel"
              style={{
                padding: '1.5rem',
                borderLeft: isPassed ? '4px solid var(--accent-gold)' : '4px solid rgba(255,255,255,0.1)',
                background: isCurrent ? 'var(--bg-card-hover)' : 'var(--bg-card)',
                display: 'flex',
                gap: '1rem',
                alignItems: 'flex-start'
              }}
            >
              <div style={{ marginTop: '2px', color: isPassed ? 'var(--accent-gold)' : 'var(--text-dim)' }}>
                {isPassed ? <CheckCircle2 size={22} /> : <Circle size={22} />}
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.35rem' }}>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: isPassed ? 'var(--text-main)' : 'var(--text-dim)' }}>
                    {item.title}
                  </h4>
                  <span style={{ fontSize: '0.8rem', padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-pill)', background: isPassed ? 'rgba(230, 197, 148, 0.15)' : 'rgba(255,255,255,0.05)', color: isPassed ? 'var(--accent-gold)' : 'var(--text-dim)', fontWeight: 600 }}>
                    {item.month} Month{item.month > 1 ? 's' : ''} {isPassed ? '✓' : ''}
                  </span>
                </div>
                <p style={{ fontSize: '0.875rem', color: isPassed ? 'var(--text-muted)' : 'var(--text-dim)', lineHeight: 1.5 }}>
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
