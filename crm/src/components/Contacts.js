import React, { useState } from 'react';
import { contacts } from '../data/sampleData';

const statusColors = {
  Active: { bg: '#F0FDF4', color: '#16A34A', dot: '#22C55E' },
  Prospect: { bg: '#EFF6FF', color: '#2563EB', dot: '#3B82F6' },
  Inactive: { bg: '#F8FAFC', color: '#64748B', dot: '#94A3B8' },
};

export default function Contacts() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [selectedId, setSelectedId] = useState(null);

  const filtered = contacts.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.company.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || c.status === filter;
    return matchSearch && matchFilter;
  });

  const selected = contacts.find(c => c.id === selectedId);

  return (
    <div style={{ padding: '32px 32px 40px', display: 'flex', gap: 20 }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: '#0F172A', letterSpacing: '-0.4px' }}>Contacts</h1>
            <p style={{ color: '#64748B', fontSize: 14, marginTop: 4 }}>{contacts.length} total contacts</p>
          </div>
          <button style={{
            display: 'flex', alignItems: 'center', gap: 6,
            background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
            color: '#fff', border: 'none', borderRadius: 10,
            padding: '10px 18px', fontSize: 13, fontWeight: 600,
            cursor: 'pointer', boxShadow: '0 4px 12px rgba(99,102,241,0.3)',
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M12 5v14M5 12h14" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
            Add Contact
          </button>
        </div>

        {/* Toolbar */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
          <div style={{
            flex: 1, display: 'flex', alignItems: 'center', gap: 10,
            background: '#fff', border: '1px solid #E2E8F0',
            borderRadius: 10, padding: '0 14px',
            boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
          }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="7" stroke="#94A3B8" strokeWidth="2"/>
              <path d="M21 21l-4.35-4.35" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search contacts..."
              style={{
                flex: 1, border: 'none', outline: 'none',
                fontSize: 13.5, color: '#1E293B',
                background: 'transparent', padding: '10px 0',
              }}
            />
          </div>
          {['All', 'Active', 'Prospect', 'Inactive'].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: '8px 14px', borderRadius: 8, border: 'none',
              fontSize: 13, fontWeight: 500, cursor: 'pointer',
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

        {/* Table */}
        <div style={{
          background: '#fff',
          borderRadius: 16,
          border: '1px solid #F1F5F9',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          overflow: 'hidden',
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#FAFAFA', borderBottom: '1px solid #F1F5F9' }}>
                {['Contact', 'Company', 'Status', 'Deals', 'Value', 'Last Contact'].map(h => (
                  <th key={h} style={{
                    padding: '12px 16px', textAlign: 'left',
                    fontSize: 11, fontWeight: 600,
                    color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.6px',
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, i) => {
                const sc = statusColors[c.status];
                const isSelected = selectedId === c.id;
                return (
                  <tr
                    key={c.id}
                    onClick={() => setSelectedId(isSelected ? null : c.id)}
                    style={{
                      borderBottom: i < filtered.length - 1 ? '1px solid #F8FAFC' : 'none',
                      cursor: 'pointer',
                      background: isSelected ? '#F5F3FF' : 'transparent',
                      transition: 'background 0.1s',
                    }}
                    onMouseEnter={e => { if (!isSelected) e.currentTarget.style.background = '#FAFAFA'; }}
                    onMouseLeave={e => { if (!isSelected) e.currentTarget.style.background = 'transparent'; }}
                  >
                    <td style={{ padding: '13px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{
                          width: 36, height: 36,
                          background: c.color,
                          borderRadius: '50%',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: 12, fontWeight: 700, color: '#fff', flexShrink: 0,
                        }}>
                          {c.avatar}
                        </div>
                        <div>
                          <div style={{ fontSize: 13.5, fontWeight: 600, color: '#0F172A' }}>{c.name}</div>
                          <div style={{ fontSize: 12, color: '#94A3B8' }}>{c.email}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '13px 16px' }}>
                      <div style={{ fontSize: 13, color: '#1E293B', fontWeight: 500 }}>{c.company}</div>
                      <div style={{ fontSize: 12, color: '#94A3B8' }}>{c.role}</div>
                    </td>
                    <td style={{ padding: '13px 16px' }}>
                      <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: 5,
                        background: sc.bg, color: sc.color,
                        padding: '4px 10px', borderRadius: 20,
                        fontSize: 12, fontWeight: 600,
                      }}>
                        <div style={{ width: 5, height: 5, borderRadius: '50%', background: sc.dot }}/>
                        {c.status}
                      </div>
                    </td>
                    <td style={{ padding: '13px 16px' }}>
                      <span style={{ fontSize: 13, color: '#1E293B', fontWeight: 500 }}>{c.deals}</span>
                    </td>
                    <td style={{ padding: '13px 16px' }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: '#10B981' }}>{c.value}</span>
                    </td>
                    <td style={{ padding: '13px 16px' }}>
                      <span style={{ fontSize: 12, color: '#94A3B8' }}>{c.lastContact}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div style={{ padding: '40px', textAlign: 'center', color: '#94A3B8', fontSize: 14 }}>
              No contacts found
            </div>
          )}
        </div>
      </div>

      {/* Detail Panel */}
      {selected && (
        <div style={{
          width: 280,
          background: '#fff',
          borderRadius: 16,
          border: '1px solid #F1F5F9',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          padding: '24px 20px',
          alignSelf: 'flex-start',
          position: 'sticky',
          top: 32,
          flexShrink: 0,
        }}>
          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <div style={{
              width: 60, height: 60,
              background: selected.color,
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, fontWeight: 700, color: '#fff',
              margin: '0 auto 12px',
            }}>
              {selected.avatar}
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, color: '#0F172A' }}>{selected.name}</div>
            <div style={{ fontSize: 13, color: '#64748B', marginTop: 2 }}>{selected.role} · {selected.company}</div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 5,
              background: statusColors[selected.status].bg,
              color: statusColors[selected.status].color,
              padding: '4px 12px', borderRadius: 20,
              fontSize: 12, fontWeight: 600, marginTop: 10,
            }}>
              <div style={{ width: 5, height: 5, borderRadius: '50%', background: statusColors[selected.status].dot }}/>
              {selected.status}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingTop: 16, borderTop: '1px solid #F1F5F9' }}>
            {[
              { label: 'Email', value: selected.email },
              { label: 'Total Value', value: selected.value },
              { label: 'Active Deals', value: selected.deals },
              { label: 'Last Contact', value: selected.lastContact },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: '#94A3B8', fontWeight: 500 }}>{item.label}</span>
                <span style={{ fontSize: 13, color: '#1E293B', fontWeight: 500, textAlign: 'right', maxWidth: '60%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
            <button style={{
              flex: 1, padding: '9px', borderRadius: 8,
              background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
              color: '#fff', border: 'none', fontSize: 13, fontWeight: 600, cursor: 'pointer',
            }}>
              Message
            </button>
            <button style={{
              flex: 1, padding: '9px', borderRadius: 8,
              background: '#F8FAFC', color: '#64748B',
              border: '1px solid #E2E8F0', fontSize: 13, fontWeight: 500, cursor: 'pointer',
            }}>
              Edit
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
