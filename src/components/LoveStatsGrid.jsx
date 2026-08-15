import React from 'react';
import { Heart, Smile, Sparkles, Orbit, Moon, Flame } from 'lucide-react';
import { calculateLoveStats } from '../utils/milestoneData';

export default function LoveStatsGrid({ monthsCount, startDate }) {
  let daysExact = null;
  if (startDate) {
    const diff = Math.max(0, new Date() - new Date(startDate));
    daysExact = Math.floor(diff / (1000 * 60 * 60 * 24));
  }

  const stats = calculateLoveStats(monthsCount, daysExact);

  const statItems = [
    {
      icon: <Heart size={24} color="#ff4b72" />,
      value: stats.heartbeats,
      title: "Shared Heartbeats",
      desc: "Synchronized in rhythm since our journey began."
    },
    {
      icon: <Smile size={24} color="#e6c594" />,
      value: stats.sharedSmiles,
      title: "Shared Smiles & Giggles",
      desc: "Every laugh that made our world a brighter place."
    },
    {
      icon: <Flame size={24} color="#f77f98" />,
      value: stats.kissesShared,
      title: "Kisses & Gentle Embraces",
      desc: "Warmth shared across countless cozy mornings."
    },
    {
      icon: <Orbit size={24} color="#60a5fa" />,
      value: stats.orbitalKm,
      title: "Cosmic Distance Traveled",
      desc: "Journeyed hand-in-hand through the solar system."
    },
    {
      icon: <Moon size={24} color="#a78bfa" />,
      value: stats.dreamsShared,
      title: "Late Night Talks",
      desc: "Deep conversations whispered into starry nights."
    },
    {
      icon: <Sparkles size={24} color="#ffd166" />,
      value: `${stats.totalDays.toLocaleString()} Days`,
      title: "Unbroken Connection",
      desc: "Every single sunrise spent in love and gratitude."
    }
  ];

  return (
    <section>
      <div className="section-header">
        <p className="section-tag">Devotion Metrics</p>
        <h2 className="section-title">Our Love by the Numbers</h2>
      </div>

      <div className="stats-grid">
        {statItems.map((item, index) => (
          <div key={index} className="stat-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div className="stat-icon">{item.icon}</div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: 600 }}>
                #0{index + 1}
              </span>
            </div>
            <div className="stat-value">{item.value}</div>
            <div className="stat-title">{item.title}</div>
            <p className="stat-desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
