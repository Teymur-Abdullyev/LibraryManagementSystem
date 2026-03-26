import React, { useState } from 'react';
import { activities } from '../data/sampleData';

const typeConfig = {
  call: {
    icon: (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: '#6366F1',
    bg: '#EEF2FF',
    label: 'Call',
  },
  email: {
    icon: (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22 6l-10 7L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: '#0EA5E9',
    bg: '#F0F9FF',
    label: 'Email',
  },
  meeting: {
    icon: (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: '#10B981',
    bg: '#F0FDF4',
    label: 'Meeting',
  },
  task: {
    icon: (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
        <path d="M9 11l3 3L22 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: '#F59E0B',
    bg: '#FFFBEB',
    label: 'Task',
  },
};

const priorityColors = {
  High: { color: '#DC2626', bg: '#FEF2F2' },
  Medium: { color: '#D97706', bg: '#FFFBEB' },
  Low: { color: '#16A34A', bg: '#F0FDF4' },
};

export default function Activities() {
  const [items, setItems] = useState(activities);
  const [filter, setFilter] = useState('All');

  const toggleDone = (id) => {
    setItems(prev => prev.map(a => a.id === id ? { ...a, done: !a.done } : a));
  };

  const grouped = items.reduce((acc, a) => {
    const key = a.date;
    if (!acc[key]) acc[key] = [];
    acc[key].push(a);
    return acc;
  }, {});

  const filteredGrouped = Object.entries(grouped).reduce((acc, [date, acts]) => {
    const filtered = acts.filter(a => filter === 'All' || a.type === filter.toLowerCase() || (filter === 'Done' && a.done) || (filter === 'Pending' && !a.done));
    if (filtered.length > 0) acc[date] = filtered;
    return acc;
  }, {});

  const doneCount = items.filter(a => a.done).length;

  return (
    <div style={{ padding: '32px 32px 40px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#0F172A', letterSpacing: '-0.4px' }}>Activities</h1>
          <p style={{ color: '#64748B', fontSize: 14, marginTop: 4 }}>
            {doneCount} of {items.length} completed today
          </p>
        </div>
        <button style={{
          display: 'flex', alignItems: 'center', gap: 6,
          background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
          color: '#fff', border: 'none', borderRadius: 10,
          padding: '10px 18px', fontSize: 13, fontWeight: 600, cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(99,102,241,0.3)',
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M12 5v14M5 12h14" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
          New Activity
        </button>
      </div>

      {/* Progress Bar */}
      <div style={{
        background: '#fff', borderRadius: 14, padding: '16px 20px',
        border: '1px solid #F1F5F9', boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
        marginBottom: 20,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: '#0F172A' }}>Today's Progress</span>
          <span style={{ fontSize: 13, fontWeight: 700, color: '#6366F1' }}>{Math.round((doneCount / items.length) * 100)}%</span>
        </div>
        <div style={{ height: 7, background: '#F1F5F9', borderRadius: 10, overflow: 'hidden' }}>
          <div style={{
            height: '100%',
            width: `${(doneCount / items.length) * 100}%`,
            background: 'linear-gradient(90deg, #6366F1, #8B5CF6)',
            borderRadius: 10,
            transition: 'width 0.3s ease',
          }}/>
        </div>
        <div style={{ display: 'flex', gap: 16, marginTop: 12 }}>
          {Object.entries(typeConfig).map(([type, cfg]) => {
            const count = items.filter(a => a.type === type).length;
            return (
              <div key={type} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <div style={{ width: 7, height: 7, borderRadius: '50%', background: cfg.color }}/>
                <span style={{ fontSize: 11, color: '#64748B' }}>{count} {cfg.label}{count !== 1 ? 's' : ''}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filter */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {['All', 'Call', 'Email', 'Meeting', 'Task', 'Pending', 'Done'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: '7px 14px', borderRadius: 8, border: 'none',
            fontSize: 12.5, fontWeight: 500, cursor: 'pointer',
            background: filter === f ? '#6366F1' : '#fff',
            color: filter === f ? '#fff' : '#64748B',
            boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
            border: filter === f ? 'none' : '1px solid #E2E8F0',
            transition: 'all 0.15s',
          }}>
            {f}
          </button>
        ))}
      </div>

      {/* Activity Groups */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {Object.entries(filteredGrouped).map(([date, acts]) => (
          <div key={date}>
            <div style={{
              fontSize: 11, fontWeight: 700,
              color: '#94A3B8', textTransform: 'uppercase',
              letterSpacing: '0.8px', marginBottom: 10,
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              {date}
              <div style={{ flex: 1, height: 1, background: '#F1F5F9' }}/>
            </div>

            <div style={{
              background: '#fff', borderRadius: 16,
              border: '1px solid #F1F5F9',
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
              overflow: 'hidden',
            }}>
              {acts.map((activity, i) => {
                const cfg = typeConfig[activity.type];
                const pc = priorityColors[activity.priority];
                return (
                  <div
                    key={activity.id}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 14,
                      padding: '14px 18px',
                      borderBottom: i < acts.length - 1 ? '1px solid #F8FAFC' : 'none',
                      opacity: activity.done ? 0.5 : 1,
                      transition: 'opacity 0.2s',
                    }}
                  >
                    {/* Checkbox */}
                    <button
                      onClick={() => toggleDone(activity.id)}
                      style={{
                        width: 20, height: 20, borderRadius: 6,
                        border: activity.done ? 'none' : '2px solid #CBD5E1',
                        background: activity.done ? '#6366F1' : 'transparent',
                        cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0, transition: 'all 0.15s',
                      }}
                    >
                      {activity.done && (
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                          <path d="M20 6L9 17l-5-5" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      )}
                    </button>

                    {/* Type Icon */}
                    <div style={{
                      width: 32, height: 32,
                      background: cfg.bg, color: cfg.color,
                      borderRadius: 8,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      {cfg.icon}
                    </div>

                    {/* Content */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{
                        fontSize: 13.5, fontWeight: 500, color: '#0F172A',
                        textDecoration: activity.done ? 'line-through' : 'none',
                        overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                      }}>
                        {activity.title}
                      </div>
                      <div style={{ fontSize: 12, color: '#94A3B8', marginTop: 2 }}>{activity.company}</div>
                    </div>

                    {/* Meta */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
                      <span style={{
                        fontSize: 11, fontWeight: 600,
                        background: pc.bg, color: pc.color,
                        padding: '2px 8px', borderRadius: 6,
                      }}>
                        {activity.priority}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="9" stroke="#94A3B8" strokeWidth="2"/>
                          <path d="M12 7v5l3 3" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                        <span style={{ fontSize: 12, color: '#94A3B8', fontWeight: 500 }}>{activity.time}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {Object.keys(filteredGrouped).length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: '#94A3B8' }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>✓</div>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#64748B' }}>All caught up!</div>
            <div style={{ fontSize: 13, marginTop: 4 }}>No activities match this filter</div>
          </div>
        )}
      </div>
    </div>
  );
}
