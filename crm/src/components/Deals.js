import React, { useState } from 'react';
import { deals } from '../data/sampleData';

const priorityColors = {
  High: { bg: '#FEF2F2', color: '#DC2626' },
  Medium: { bg: '#FFFBEB', color: '#D97706' },
  Low: { bg: '#F0FDF4', color: '#16A34A' },
};

function DealCard({ item }) {
  const pc = priorityColors[item.priority];
  return (
    <div style={{
      background: '#fff',
      borderRadius: 12,
      padding: '14px 16px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
      border: '1px solid #F1F5F9',
      cursor: 'grab',
      transition: 'transform 0.15s, box-shadow 0.15s',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = 'translateY(-2px)';
      e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.06)';
    }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 }}>
        <div style={{ fontSize: 13.5, fontWeight: 600, color: '#0F172A', lineHeight: 1.3, flex: 1 }}>
          {item.title}
        </div>
        <div style={{
          fontSize: 10, fontWeight: 600,
          background: pc.bg, color: pc.color,
          padding: '2px 7px', borderRadius: 6,
          marginLeft: 6, flexShrink: 0,
          textTransform: 'uppercase', letterSpacing: '0.3px',
        }}>
          {item.priority}
        </div>
      </div>

      <div style={{ fontSize: 12, color: '#64748B', marginBottom: 12 }}>{item.company}</div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{
            width: 24, height: 24,
            background: item.avatarColor,
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 9, fontWeight: 700, color: '#fff',
          }}>
            {item.avatar}
          </div>
          <span style={{ fontSize: 12, color: '#64748B' }}>{item.contact}</span>
        </div>
        <div style={{ fontSize: 14, fontWeight: 700, color: '#0F172A' }}>{item.value}</div>
      </div>

      <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid #F8FAFC', display: 'flex', alignItems: 'center', gap: 4 }}>
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="#94A3B8" strokeWidth="2"/>
          <path d="M12 7v5l3 3" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <span style={{ fontSize: 11, color: '#94A3B8' }}>{item.days} days in stage</span>
      </div>
    </div>
  );
}

export default function Deals() {
  const [view, setView] = useState('kanban');
  const totalValue = deals.flatMap(d => d.items).reduce((sum, item) => {
    return sum + parseFloat(item.value.replace(/[$,]/g, ''));
  }, 0);

  return (
    <div style={{ padding: '32px 32px 40px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#0F172A', letterSpacing: '-0.4px' }}>Pipeline</h1>
          <p style={{ color: '#64748B', fontSize: 14, marginTop: 4 }}>
            {deals.flatMap(d => d.items).length} active deals · <span style={{ color: '#10B981', fontWeight: 600 }}>${totalValue.toLocaleString()}</span> total value
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          {/* View Toggle */}
          <div style={{ display: 'flex', background: '#fff', border: '1px solid #E2E8F0', borderRadius: 8, overflow: 'hidden' }}>
            {[
              { id: 'kanban', icon: '⠿' },
              { id: 'list', icon: '≡' },
            ].map(v => (
              <button key={v.id} onClick={() => setView(v.id)} style={{
                padding: '8px 14px', border: 'none', cursor: 'pointer',
                background: view === v.id ? '#6366F1' : 'transparent',
                color: view === v.id ? '#fff' : '#64748B',
                fontSize: 15, fontWeight: 500,
                transition: 'all 0.15s',
              }}>{v.icon}</button>
            ))}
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
            New Deal
          </button>
        </div>
      </div>

      {/* Stage Summary */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {deals.map(col => (
          <div key={col.stage} style={{
            flex: 1,
            background: '#fff',
            border: '1px solid #F1F5F9',
            borderTop: `3px solid ${col.color}`,
            borderRadius: '0 0 10px 10px',
            padding: '10px 12px',
          }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: col.color, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{col.stage}</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#0F172A', marginTop: 2 }}>
              ${col.items.reduce((s, i) => s + parseFloat(i.value.replace(/[$,]/g, '')), 0).toLocaleString()}
            </div>
            <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 1 }}>{col.items.length} deal{col.items.length !== 1 ? 's' : ''}</div>
          </div>
        ))}
      </div>

      {/* Kanban */}
      {view === 'kanban' && (
        <div style={{ display: 'flex', gap: 14, overflowX: 'auto', paddingBottom: 8 }}>
          {deals.map(col => (
            <div key={col.stage} style={{ minWidth: 220, width: 220, flexShrink: 0 }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 6,
                marginBottom: 10, padding: '0 4px',
              }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: col.color }}/>
                <span style={{ fontSize: 12, fontWeight: 600, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.4px' }}>
                  {col.stage}
                </span>
                <span style={{
                  marginLeft: 'auto',
                  background: col.bgColor,
                  color: col.color,
                  fontSize: 11, fontWeight: 700,
                  padding: '1px 7px', borderRadius: 10,
                }}>
                  {col.items.length}
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {col.items.map(item => <DealCard key={item.id} item={item}/>)}
                <button style={{
                  width: '100%', padding: '10px',
                  border: '1.5px dashed #E2E8F0', borderRadius: 10,
                  background: 'transparent', color: '#94A3B8',
                  fontSize: 12, cursor: 'pointer',
                  transition: 'all 0.15s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#6366F1'; e.currentTarget.style.color = '#6366F1'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#E2E8F0'; e.currentTarget.style.color = '#94A3B8'; }}
                >
                  + Add deal
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* List View */}
      {view === 'list' && (
        <div style={{
          background: '#fff', borderRadius: 16,
          border: '1px solid #F1F5F9',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          overflow: 'hidden',
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#FAFAFA', borderBottom: '1px solid #F1F5F9' }}>
                {['Deal', 'Contact', 'Stage', 'Priority', 'Value', 'Days'].map(h => (
                  <th key={h} style={{
                    padding: '12px 16px', textAlign: 'left',
                    fontSize: 11, fontWeight: 600,
                    color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.6px',
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {deals.flatMap(col => col.items.map(item => ({ ...item, stage: col.stage, stageColor: col.color }))).map((item, i, arr) => {
                const pc = priorityColors[item.priority];
                return (
                  <tr key={item.id} style={{
                    borderBottom: i < arr.length - 1 ? '1px solid #F8FAFC' : 'none',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#FAFAFA'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '13px 16px' }}>
                      <div style={{ fontSize: 13.5, fontWeight: 600, color: '#0F172A' }}>{item.title}</div>
                      <div style={{ fontSize: 12, color: '#94A3B8' }}>{item.company}</div>
                    </td>
                    <td style={{ padding: '13px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                        <div style={{ width: 26, height: 26, background: item.avatarColor, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 700, color: '#fff' }}>{item.avatar}</div>
                        <span style={{ fontSize: 13, color: '#1E293B' }}>{item.contact}</span>
                      </div>
                    </td>
                    <td style={{ padding: '13px 16px' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <div style={{ width: 6, height: 6, borderRadius: '50%', background: item.stageColor }}/>
                        <span style={{ fontSize: 12, color: '#1E293B', fontWeight: 500 }}>{item.stage}</span>
                      </div>
                    </td>
                    <td style={{ padding: '13px 16px' }}>
                      <span style={{ fontSize: 12, fontWeight: 600, background: pc.bg, color: pc.color, padding: '3px 9px', borderRadius: 6 }}>{item.priority}</span>
                    </td>
                    <td style={{ padding: '13px 16px' }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: '#0F172A' }}>{item.value}</span>
                    </td>
                    <td style={{ padding: '13px 16px' }}>
                      <span style={{ fontSize: 12, color: '#94A3B8' }}>{item.days}d</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
