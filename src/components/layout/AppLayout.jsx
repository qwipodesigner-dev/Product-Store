import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import { useApp } from '../../context/AppContext';

export default function AppLayout() {
  const [collapsed,   setCollapsed]  = useState(false);
  const [mobileOpen,  setMobileOpen] = useState(false);
  const [isMobile,    setIsMobile]   = useState(window.innerWidth < 768);
  const { toasts } = useApp();

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <div style={{ display:'flex', height:'100vh', overflow:'hidden' }}>
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed(v => !v)}
        isMobile={isMobile}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden', minWidth:0 }}>
        <Header onMenuToggle={() => setMobileOpen(v => !v)} />
        <main style={{ flex:1, overflowY:'auto', padding:'24px', background:'var(--bg)' }}>
          <Outlet />
        </main>
      </div>

      {toasts.length > 0 && (
        <div className="toast-container">
          {toasts.map(t => (
            <div key={t.id} className={`toast toast-${t.type}`}>
              <span style={{ fontSize:15 }}>{t.type==='success'?'✓':t.type==='error'?'✕':'ℹ'}</span>
              <span>{t.message}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
