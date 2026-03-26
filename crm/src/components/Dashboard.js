import React from 'react';
import { stats, recentActivity, contacts } from '../data/sampleData';

function StatCard({ stat }) {
  const icons = {
    revenue: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 1 0 0 7h5a3.5 3.5 0 1 1 0 7H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    deals: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M3 6h4v13H3zM10 10h4v9h-4zM17 3h4v16h-4z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
      </svg>
    ),
    contacts: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="9" cy="8" r="3.5" stroke="currentColor" strokeWidth="2"/>
        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M16 11a3 3 0 1 0 0-6M21 20c0-2.8-1.8-5.2-4.3-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    rate: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  };

  const colors = {
    revenue: { bg: '#EEF2FF', color: '#6366F1' },
    deals: { bg: '#F0F9FF', color: '#0EA5E9' },
    contacts: { bg: '#F0FDF4', color: '#10B981' },
    rate: { bg: '#FFF7ED', color: '#F97316' },
  };

  const c = colors[stat.icon];

  return (
    <div style={{
      background: '#fff',
      borderRadius: 16,
      padding: '20px 22px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.04)',
      border: '1px solid #F1F5F9',
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 13, color: '#64748B', fontWeight: 500 }}>{stat.label}</span>
        <div style={{
          width: 38, height: 38,
          background: c.bg,
          borderRadius: 10,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: c.color,
        }}>
          {icons[stat.icon]}
        </div>
      </div>
      <div>
        <div style={{ fontSize: 26, fontWeight: 700, color: '#0F172A', letterSpacing: '-0.5px' }}>{stat.value}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
          <span style={{
            fontSize: 12,
            color: stat.trend === 'up' ? '#10B981' : '#EF4444',
            fontWeight: 600,
          }}>
            {stat.trend === 'up' ? '↑' : '↓'} {stat.change}
          </span>
          <span style={{ fontSize: 12, color: '#94A3B8' }}>vs last month</span>
        </div>
      </div>
    </div>
  );
}

function MiniSparkline({ color }) {
  const points = [30, 55, 40, 70, 60, 85, 75, 90];
  const max = Math.max(...points);
  const min = Math.min(...points);
  const h = 40, w = 120;
  const pts = points.map((p, i) => {
    const x = (i / (points.length - 1)) * w;
    const y = h - ((p - min) / (max - min)) * h;
    return `${x},${y}`;
  }).join(' ');
  const fill = points.map((p, i) => {
    const x = (i / (points.length - 1)) * w;
    const y = h - ((p - min) / (max - min)) * h;
    return `${x},${y}`;
  });
  const fillPath = `M${fill[0]} ${fill.slice(1).map(p => `L${p}`).join(' ')} L${w},${h} L0,${h} Z`;

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: 'visible' }}>
      <defs>
        <linearGradient id={`grad-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.15"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path d={fillPath} fill={`url(#grad-${color})`}/>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export default function Dashboard() {
  const topContacts = contacts.slice(0, 4);

  return (
    <div style={{ padding: '32px 32px 40px' }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#0F172A', letterSpacing: '-0.4px' }}>Good morning, Teymur 👋</h1>
        <p style={{ color: '#64748B', fontSize: 14, marginTop: 4 }}>Here's what's happening with your pipeline today.</p>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        {stats.map((s, i) => <StatCard key={i} stat={s} />)}
      </div>

      {/* Middle Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 16, marginBottom: 16 }}>
        {/* Revenue Chart */}
        <div style={{
          background: '#fff',
          borderRadius: 16,
          padding: '22px 24px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          border: '1px solid #F1F5F9',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600, color: '#0F172A' }}>Revenue Overview</div>
              <div style={{ fontSize: 12, color: '#94A3B8', marginTop: 2 }}>Last 8 months</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {['Revenue', 'Deals'].map((l, i) => (
                <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: i === 0 ? '#6366F1' : '#10B981' }}/>
                  <span style={{ fontSize: 12, color: '#64748B' }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Bar Chart */}
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 120 }}>
            {[65, 82, 56, 94, 71, 88, 77, 100].map((h, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div style={{ width: '100%', display: 'flex', gap: 2, alignItems: 'flex-end', height: 100 }}>
                  <div style={{
                    flex: 1,
                    height: `${h}%`,
                    background: 'linear-gradient(180deg, #6366F1 0%, #8B5CF6 100%)',
                    borderRadius: '4px 4px 0 0',
                    opacity: i === 7 ? 1 : 0.6 + (i * 0.05),
                  }}/>
                  <div style={{
                    flex: 1,
                    height: `${h * 0.6}%`,
                    background: 'linear-gradient(180deg, #10B981 0%, #34D399 100%)',
                    borderRadius: '4px 4px 0 0',
                    opacity: 0.7,
                  }}/>
                </div>
                <span style={{ fontSize: 10, color: '#94A3B8' }}>
                  {['Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar'][i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div style={{
          background: '#fff',
          borderRadius: 16,
          padding: '22px 20px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          border: '1px solid #F1F5F9',
        }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: '#0F172A', marginBottom: 16 }}>Recent Activity</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {recentActivity.map(item => (
              <div key={item.id} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <div style={{
                  width: 32, height: 32,
                  background: item.color,
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 11, fontWeight: 700, color: '#fff',
                  flexShrink: 0,
                }}>
                  {item.avatar}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ fontSize: 13, color: '#1E293B', fontWeight: 600 }}>{item.user} </span>
                  <span style={{ fontSize: 13, color: '#64748B' }}>{item.action}</span>
                  <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 2 }}>{item.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Contacts */}
      <div style={{
        background: '#fff',
        borderRadius: 16,
        padding: '22px 24px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        border: '1px solid #F1F5F9',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: '#0F172A' }}>Top Contacts</div>
          <span style={{ fontSize: 12, color: '#6366F1', fontWeight: 500, cursor: 'pointer' }}>View all →</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          {topContacts.map(c => (
            <div key={c.id} style={{
              padding: '16px 14px',
              background: '#FAFAFA',
              borderRadius: 12,
              border: '1px solid #F1F5F9',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, textAlign: 'center',
            }}>
              <div style={{
                width: 44, height: 44,
                background: c.color,
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 14, fontWeight: 700, color: '#fff',
              }}>
                {c.avatar}
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#0F172A' }}>{c.name}</div>
                <div style={{ fontSize: 11, color: '#64748B', marginTop: 2 }}>{c.role}</div>
                <div style={{ fontSize: 11, color: '#94A3B8' }}>{c.company}</div>
              </div>
              <div style={{
                fontSize: 12, fontWeight: 600,
                color: '#10B981',
                background: '#F0FDF4',
                padding: '3px 10px',
                borderRadius: 20,
              }}>
                {c.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
