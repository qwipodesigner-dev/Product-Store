import React from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const TITLES = {
  '/dashboard':            { title:'Dashboard',       sub:'Overview of your catalog' },
  '/products/skus':        { title:'SKU List',         sub:'Manage your product catalog' },
  '/products/categories':  { title:'Categories',       sub:'Organize products by category' },
  '/products/companies':   { title:'Companies',        sub:'Manage company accounts' },
  '/products/brands':      { title:'Brands',           sub:'Brand management' },
  '/products/variants':    { title:'Variants',         sub:'Product variants & attributes' },
  '/products/packaging':   { title:'Packaging Units',  sub:'Packaging configurations' },
  '/admin/approvals':      { title:'User Approvals',   sub:'Review access requests' },
  '/admin/users':          { title:'User Management',  sub:'Manage users & permissions' },
};

export default function Header({ onMenuToggle }) {
  const loc = useLocation();
  const { user } = useAuth();

  const page = Object.entries(TITLES).findLast(([k]) => loc.pathname.startsWith(k))?.[1]
    || { title: 'Master Catalog', sub: '' };

  const avatarColor = ['#4F46E5','#16A34A','#D97706','#DC2626','#0891B2'][Math.abs((user?.name||'').charCodeAt(0)||0) % 5];

  return (
    <header style={{ height:60, background:'white', borderBottom:'1px solid var(--border)', display:'flex', alignItems:'center', padding:'0 24px', gap:16, flexShrink:0, position:'sticky', top:0, zIndex:100 }}>
      {/* Mobile hamburger */}
      <button onClick={onMenuToggle} className="btn btn-ghost btn-icon show-mobile" style={{ marginLeft:-8 }}>
        ☰
      </button>

      {/* Page title */}
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontSize:15, fontWeight:700, color:'#18181B', letterSpacing:'-0.02em', lineHeight:1 }}>{page.title}</div>
        {page.sub && <div style={{ fontSize:11.5, color:'#71717A', marginTop:2 }}>{page.sub}</div>}
      </div>

      {/* Right side */}
      <div style={{ display:'flex', alignItems:'center', gap:10 }}>
        {/* Search */}
        <div className="search-wrap hide-mobile" style={{ width:220 }}>
          <span className="search-icon">🔍</span>
          <input className="form-input" placeholder="Search SKUs, brands…" style={{ fontSize:12.5, height:34, paddingTop:7, paddingBottom:7 }} />
        </div>

        {/* Notifications */}
        <div style={{ position:'relative' }}>
          <button className="btn btn-ghost btn-icon" style={{ fontSize:17, color:'#52525B' }}>🔔</button>
          <span style={{ position:'absolute', top:4, right:4, width:8, height:8, background:'#DC2626', borderRadius:99, border:'2px solid white' }}/>
        </div>

        {/* Avatar chip */}
        <div style={{ display:'flex', alignItems:'center', gap:8, padding:'5px 10px 5px 6px', borderRadius:99, border:'1px solid var(--border)', cursor:'pointer', transition:'background 0.12s', background:'white' }}
          onMouseOver={e=>e.currentTarget.style.background='var(--gray-50)'}
          onMouseOut={e=>e.currentTarget.style.background='white'}>
          <div className="avatar av-sm" style={{ background:avatarColor }}>{(user?.name||'U')[0]}</div>
          <span style={{ fontSize:12.5, fontWeight:600, color:'#18181B' }} className="hide-mobile">{user?.name?.split(' ')[0]}</span>
          <span style={{ fontSize:9, color:'#A1A1AA' }} className="hide-mobile">▾</span>
        </div>
      </div>
    </header>
  );
}
