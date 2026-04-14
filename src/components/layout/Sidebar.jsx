import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const NAV = [
  { section: null, items: [
    { path:'/dashboard', icon:'▦', label:'Dashboard' },
  ]},
  { section: 'Products', items: [
    { path:'/products/skus',      icon:'📦', label:'My SKU List' },
    { path:'/products/categories',icon:'🗂',  label:'Categories' },
    { path:'/products/companies', icon:'🏢', label:'Companies' },
    { path:'/products/brands',    icon:'🏷',  label:'Brands' },
    { path:'/products/variants',  icon:'🔀', label:'Variants' },
    { path:'/products/packaging', icon:'📫', label:'Packaging Units' },
  ]},
  { section: 'Administration', adminOnly: true, items: [
    { path:'/admin/approvals', icon:'✅', label:'User Approvals', badge:3 },
    { path:'/admin/users',     icon:'👥', label:'User Management' },
  ]},
];

function QwipoIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink:0 }}>
      <circle cx="50" cy="50" r="50" fill="#9B6DFF"/>
      {/* Hexagon ring */}
      <path d="M50 18L72 31V57L50 70L28 57V31L50 18Z" fill="white" opacity="0.15"/>
      <path d="M50 22L69 33.5V56.5L50 68L31 56.5V33.5L50 22Z" stroke="white" strokeWidth="5" fill="none"/>
      {/* Inner hex cutout */}
      <path d="M50 34L61 40.5V53.5L50 60L39 53.5V40.5L50 34Z" fill="#9B6DFF"/>
      {/* Q tail */}
      <path d="M55 58Q62 65 68 72" stroke="white" strokeWidth="5" strokeLinecap="round"/>
    </svg>
  );
}

function QwipoLogo() {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
      <QwipoIcon size={34} />
      <div>
        <div style={{ fontSize:17, fontWeight:800, color:'white', letterSpacing:'-0.02em', lineHeight:1.1, fontFamily:'system-ui,sans-serif' }}>QWIPO</div>
        <div style={{ fontSize:9.5, color:'#7C3AED', fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase', lineHeight:1 }}>Master Catalog</div>
      </div>
    </div>
  );
}

export default function Sidebar({ collapsed, onToggle, isMobile, mobileOpen, onMobileClose }) {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();

  const isAdmin = user?.role === 'admin';
  const w = collapsed ? 58 : 228;

  const goto = path => { nav(path); if (onMobileClose) onMobileClose(); };
  const isActive = path => loc.pathname === path || (path !== '/dashboard' && loc.pathname.startsWith(path));

  const avatarColors = ['#4F46E5','#16A34A','#D97706','#DC2626','#0891B2'];
  const avatarColor  = avatarColors[Math.abs((user?.name||'').charCodeAt(0)||0) % avatarColors.length];

  // Desktop: position relative in flex flow
  // Mobile:  position fixed, slide in/out
  const sidebarStyle = isMobile ? {
    position: 'fixed', top:0, left:0, bottom:0,
    transform: mobileOpen ? 'translateX(0)' : `translateX(-${w}px)`,
    transition: 'transform 0.22s ease',
    zIndex: 300,
    width: w,
  } : {
    position: 'relative',
    width: w,
    transition: 'width 0.2s ease',
    flexShrink: 0,
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isMobile && mobileOpen && (
        <div onClick={onMobileClose} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:299, backdropFilter:'blur(2px)' }} />
      )}

      <aside style={{
        ...sidebarStyle,
        minHeight: '100vh',
        background: 'var(--sidebar-bg)',
        borderRight: '1px solid var(--sidebar-border)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}>
        {/* Logo */}
        <div style={{ padding: collapsed ? '13px 0' : '13px 14px', display:'flex', alignItems:'center', height:60, borderBottom:'1px solid var(--sidebar-border)', flexShrink:0, justifyContent: collapsed?'center':'flex-start' }}>
          {collapsed ? <QwipoIcon size={32} /> : <QwipoLogo />}
        </div>

        {/* Nav */}
        <nav style={{ flex:1, padding:'10px 0', overflowY:'auto', overflowX:'hidden' }}>
          {NAV.map(group => {
            if (group.adminOnly && !isAdmin) return null;
            return (
              <div key={group.section || 'main'} style={{ marginBottom:4 }}>
                {group.section && !collapsed && (
                  <div style={{ padding:'10px 14px 4px', fontSize:10, fontWeight:700, color:'#3F3F46', letterSpacing:'0.08em', textTransform:'uppercase' }}>{group.section}</div>
                )}
                {group.items.map(item => {
                  const active = isActive(item.path);
                  return (
                    <button key={item.path} onClick={() => goto(item.path)}
                      title={collapsed ? item.label : undefined}
                      style={{
                        display:'flex', alignItems:'center', gap:10,
                        width:'100%',
                        padding: collapsed ? '9px 0' : '9px 14px 9px 12px',
                        background: active ? 'rgba(99,102,241,0.12)' : 'transparent',
                        borderLeft: `3px solid ${active ? '#6366F1' : 'transparent'}`,
                        border:'none',
                        cursor:'pointer',
                        transition:'all 0.12s',
                        color: active ? '#A5B4FC' : 'var(--sidebar-text)',
                        justifyContent: collapsed ? 'center' : 'flex-start',
                        borderRight:'none', borderTop:'none', borderBottom:'none',
                        position:'relative',
                      }}>
                      <span style={{ fontSize:15, flexShrink:0, lineHeight:1 }}>{item.icon}</span>
                      {!collapsed && (
                        <>
                          <span style={{ fontSize:13, fontWeight: active?600:400, whiteSpace:'nowrap', flex:1, textAlign:'left' }}>{item.label}</span>
                          {item.badge > 0 && (
                            <span style={{ minWidth:18, height:18, background:'#DC2626', color:'white', borderRadius:99, fontSize:9.5, fontWeight:700, display:'flex', alignItems:'center', justifyContent:'center', padding:'0 4px' }}>{item.badge}</span>
                          )}
                        </>
                      )}
                      {collapsed && item.badge > 0 && (
                        <span style={{ position:'absolute', top:6, right:8, width:7, height:7, background:'#DC2626', borderRadius:99, border:'1.5px solid var(--sidebar-bg)' }}/>
                      )}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </nav>

        {/* User footer */}
        <div style={{ borderTop:'1px solid var(--sidebar-border)', padding: collapsed?'12px 0':'12px 10px', flexShrink:0 }}>
          {collapsed ? (
            <div style={{ display:'flex', justifyContent:'center' }}>
              <div className="avatar av-md" style={{ background:avatarColor }}>{(user?.name||'U')[0]}</div>
            </div>
          ) : (
            <div style={{ display:'flex', alignItems:'center', gap:9 }}>
              <div className="avatar av-md" style={{ background:avatarColor, flexShrink:0 }}>{(user?.name||'U')[0]}</div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:12.5, fontWeight:600, color:'#E4E4E7', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{user?.name}</div>
                <div style={{ fontSize:10.5, color:'#52525B', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{user?.role==='admin'?'Administrator':user?.company}</div>
              </div>
              <button onClick={() => logout(() => nav('/'))} title="Sign out"
                style={{ background:'none', border:'none', cursor:'pointer', color:'#52525B', fontSize:15, padding:4, flexShrink:0, borderRadius:6, transition:'color 0.12s' }}
                onMouseOver={e=>e.currentTarget.style.color='#E4E4E7'}
                onMouseOut={e=>e.currentTarget.style.color='#52525B'}>
                ⎋
              </button>
            </div>
          )}
        </div>

        {/* Collapse toggle — desktop only */}
        {!isMobile && (
          <button onClick={onToggle}
            style={{ position:'absolute', top:18, right:-11, width:22, height:22, background:'var(--sidebar-bg)', border:'1px solid rgba(255,255,255,0.12)', borderRadius:99, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color:'#71717A', fontSize:10, zIndex:10 }}>
            {collapsed ? '›' : '‹'}
          </button>
        )}
      </aside>
    </>
  );
}
