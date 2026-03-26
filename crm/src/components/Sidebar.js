import React from 'react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon },
  { id: 'contacts', label: 'Contacts', icon: ContactsIcon },
  { id: 'deals', label: 'Pipeline', icon: DealsIcon },
  { id: 'activities', label: 'Activities', icon: ActivitiesIcon },
];

function DashboardIcon({ active }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="7" height="7" rx="1.5" fill={active ? '#fff' : 'none'} stroke={active ? '#fff' : '#94A3B8'} strokeWidth="1.8"/>
      <rect x="14" y="3" width="7" height="7" rx="1.5" fill={active ? '#fff' : 'none'} stroke={active ? '#fff' : '#94A3B8'} strokeWidth="1.8"/>
      <rect x="3" y="14" width="7" height="7" rx="1.5" fill={active ? '#fff' : 'none'} stroke={active ? '#fff' : '#94A3B8'} strokeWidth="1.8"/>
      <rect x="14" y="14" width="7" height="7" rx="1.5" fill={active ? '#fff' : 'none'} stroke={active ? '#fff' : '#94A3B8'} strokeWidth="1.8"/>
    </svg>
  );
}

function ContactsIcon({ active }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="9" cy="8" r="3.5" stroke={active ? '#fff' : '#94A3B8'} strokeWidth="1.8"/>
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke={active ? '#fff' : '#94A3B8'} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M16 11a3 3 0 1 0 0-6" stroke={active ? '#fff' : '#94A3B8'} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M21 20c0-2.8-1.8-5.2-4.3-6" stroke={active ? '#fff' : '#94A3B8'} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  );
}

function DealsIcon({ active }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M3 6h4v13H3zM10 10h4v9h-4zM17 3h4v16h-4z" stroke={active ? '#fff' : '#94A3B8'} strokeWidth="1.8" strokeLinejoin="round"/>
    </svg>
  );
}

function ActivitiesIcon({ active }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="4" width="18" height="17" rx="2" stroke={active ? '#fff' : '#94A3B8'} strokeWidth="1.8"/>
      <path d="M8 2v4M16 2v4M3 10h18" stroke={active ? '#fff' : '#94A3B8'} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M8 14h4M8 17h8" stroke={active ? '#fff' : '#94A3B8'} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  );
}

export default function Sidebar({ active, onNav }) {
  return (
    <aside style={{
      width: 220,
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #0F172A 0%, #1E1B4B 100%)',
      display: 'flex',
      flexDirection: 'column',
      padding: '0 12px 24px',
      position: 'fixed',
      left: 0,
      top: 0,
      bottom: 0,
      zIndex: 100,
    }}>
      {/* Logo */}
      <div style={{ padding: '28px 8px 32px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34,
            background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
            borderRadius: 10,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <div style={{ color: '#fff', fontWeight: 700, fontSize: 15, letterSpacing: '-0.3px' }}>NexusCRM</div>
            <div style={{ color: '#6366F1', fontSize: 10, fontWeight: 500, letterSpacing: '0.5px', textTransform: 'uppercase' }}>Pro</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, paddingTop: 16 }}>
        <div style={{ fontSize: 10, color: '#475569', fontWeight: 600, letterSpacing: '0.8px', textTransform: 'uppercase', padding: '0 8px 8px' }}>
          Main Menu
        </div>
        {navItems.map(item => {
          const isActive = active === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onNav(item.id)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 12px',
                borderRadius: 10,
                border: 'none',
                cursor: 'pointer',
                marginBottom: 2,
                background: isActive
                  ? 'linear-gradient(90deg, rgba(99,102,241,0.25) 0%, rgba(139,92,246,0.15) 100%)'
                  : 'transparent',
                borderLeft: isActive ? '2px solid #6366F1' : '2px solid transparent',
                transition: 'all 0.15s ease',
              }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
            >
              <Icon active={isActive} />
              <span style={{
                color: isActive ? '#fff' : '#94A3B8',
                fontSize: 13.5,
                fontWeight: isActive ? 600 : 400,
                letterSpacing: '-0.1px',
              }}>
                {item.label}
              </span>
              {isActive && (
                <div style={{
                  marginLeft: 'auto',
                  width: 6, height: 6,
                  borderRadius: '50%',
                  background: '#6366F1',
                }} />
              )}
            </button>
          );
        })}
      </nav>

      {/* User Card */}
      <div style={{
        background: 'rgba(255,255,255,0.04)',
        borderRadius: 12,
        padding: '12px 14px',
        border: '1px solid rgba(255,255,255,0.06)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34,
            background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 700, color: '#fff',
            flexShrink: 0,
          }}>
            T
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ color: '#F1F5F9', fontSize: 13, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Teymur A.</div>
            <div style={{ color: '#64748B', fontSize: 11 }}>Admin</div>
          </div>
          <svg style={{ marginLeft: 'auto', flexShrink: 0 }} width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M12 5v14M5 12l7 7 7-7" stroke="#475569" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
      </div>
    </aside>
  );
}
