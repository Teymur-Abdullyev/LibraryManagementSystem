import React from 'react';

const pages = {
  dashboard: 'Dashboard',
  contacts: 'Contacts',
  deals: 'Pipeline',
  activities: 'Activities',
};

export default function Header({ page }) {
  return (
    <header style={{
      height: 60,
      background: '#fff',
      borderBottom: '1px solid #F1F5F9',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 32px',
      position: 'sticky',
      top: 0,
      zIndex: 50,
    }}>
      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 12, color: '#94A3B8' }}>NexusCRM</span>
        <span style={{ fontSize: 12, color: '#CBD5E1' }}>/</span>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#0F172A' }}>{pages[page]}</span>
      </div>

      {/* Right Side */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {/* Search */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          background: '#F8FAFC', border: '1px solid #E2E8F0',
          borderRadius: 8, padding: '6px 12px', cursor: 'pointer',
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="7" stroke="#94A3B8" strokeWidth="2"/>
            <path d="M21 21l-4.35-4.35" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <span style={{ fontSize: 13, color: '#94A3B8' }}>Quick search...</span>
          <span style={{ fontSize: 10, color: '#CBD5E1', background: '#F1F5F9', padding: '1px 5px', borderRadius: 4, fontWeight: 600 }}>⌘K</span>
        </div>

        {/* Notification Bell */}
        <button style={{
          position: 'relative', width: 36, height: 36,
          borderRadius: 8, border: '1px solid #E2E8F0',
          background: '#fff', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <div style={{
            position: 'absolute', top: 7, right: 7,
            width: 7, height: 7, borderRadius: '50%',
            background: '#6366F1', border: '1.5px solid #fff',
          }}/>
        </button>

        {/* Avatar */}
        <div style={{
          width: 34, height: 34,
          background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, fontWeight: 700, color: '#fff',
          cursor: 'pointer',
        }}>
          T
        </div>
      </div>
    </header>
  );
}
