import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Contacts from './components/Contacts';
import Deals from './components/Deals';
import Activities from './components/Activities';

export default function App() {
  const [page, setPage] = useState('dashboard');

  const pages = {
    dashboard: Dashboard,
    contacts: Contacts,
    deals: Deals,
    activities: Activities,
  };

  const PageComponent = pages[page];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F0F2F5' }}>
      <Sidebar active={page} onNav={setPage} />
      <div style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header page={page} />
        <main style={{ flex: 1, overflowX: 'hidden' }}>
          <PageComponent />
        </main>
      </div>
    </div>
  );
}
