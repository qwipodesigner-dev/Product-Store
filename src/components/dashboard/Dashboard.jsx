import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { mockSKUs, mockUsers, mockActivity } from '../../data/mockData';

const STAT_CARDS = [
  { label:'Total SKUs',   icon:'📦', color:'#4F46E5', bg:'#EEF2FF', getValue: skus => skus.length,                          trend:'+12 this month' },
  { label:'Published',    icon:'🚀', color:'#16A34A', bg:'#F0FDF4', getValue: skus => skus.filter(s=>s.status==='published').length, trend:'↑ 8 new' },
  { label:'Drafts',       icon:'✏️',  color:'#D97706', bg:'#FFFBEB', getValue: skus => skus.filter(s=>s.status==='draft').length,     trend:'4 pending review' },
  { label:'Brands',       icon:'🏷',  color:'#0891B2', bg:'#F0F9FF', getValue: () => 24,                                    trend:'Across 5 companies' },
];

const ACTIVITY = [
  { user:'Priya S.',  action:'Published', target:'Maggi 2-Min Noodles 70g',   time:'2 min ago',  color:'#16A34A', ic:'🚀' },
  { user:'Ravi M.',   action:'Updated',   target:'Dove Soap 100g variant',     time:'18 min ago', color:'#4F46E5', ic:'✏️'  },
  { user:'Arjun K.',  action:'Approved',  target:'New user · priya@nestle.com',time:'1 hr ago',   color:'#D97706', ic:'✅' },
  { user:'Sneha P.',  action:'Added',     target:'Kitkat 4-finger SKU',        time:'3 hrs ago',  color:'#0891B2', ic:'➕' },
  { user:'Ravi M.',   action:'Rejected',  target:'Duplicate SKU request',      time:'Yesterday',  color:'#DC2626', ic:'✕'  },
];

const COMPANIES = [
  { name:'Nestlé India',  brands:8,  skus:312, color:'#4F46E5' },
  { name:'HUL',           brands:6,  skus:287, color:'#16A34A' },
  { name:'ITC Limited',   brands:5,  skus:198, color:'#D97706' },
  { name:'Britannia',     brands:4,  skus:145, color:'#0891B2' },
  { name:'Dabur India',   brands:3,  skus:306, color:'#7C3AED' },
];

const HEALTH = [
  { label:'Images attached',    pct:82 },
  { label:'Pricing complete',   pct:94 },
  { label:'Descriptions filled',pct:71 },
  { label:'Compliance info',    pct:58 },
];

export default function Dashboard() {
  const { user } = useAuth();
  const nav = useNavigate();
  const pendingCount = mockUsers.filter(u => u.status === 'pending').length;

  return (
    <div style={{ maxWidth:1280, margin:'0 auto', display:'flex', flexDirection:'column', gap:20 }}>

      {/* Welcome banner */}
      <div style={{ background:'linear-gradient(135deg,#4F46E5 0%,#7C3AED 100%)', borderRadius:16, padding:'24px 28px', color:'white', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', right:-20, top:-20, width:160, height:160, background:'rgba(255,255,255,0.05)', borderRadius:99 }}/>
        <div style={{ position:'absolute', right:60, bottom:-40, width:120, height:120, background:'rgba(255,255,255,0.04)', borderRadius:99 }}/>
        <div style={{ position:'relative', display:'flex', alignItems:'center', justifyContent:'space-between', gap:16, flexWrap:'wrap' }}>
          <div>
            <div style={{ fontSize:11, fontWeight:600, letterSpacing:'0.06em', textTransform:'uppercase', color:'rgba(255,255,255,0.6)', marginBottom:6 }}>
              {new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'})}
            </div>
            <h1 style={{ fontSize:22, fontWeight:800, letterSpacing:'-0.02em', marginBottom:4 }}>
              Good {new Date().getHours()<12?'morning':'afternoon'}, {user?.name?.split(' ')[0]} 👋
            </h1>
            <p style={{ fontSize:13.5, color:'rgba(255,255,255,0.75)', lineHeight:1.5 }}>
              Your Master Catalog is live with <strong>1,248 SKUs</strong> across 5 companies.
            </p>
          </div>
          {pendingCount > 0 && user?.role==='admin' && (
            <button onClick={()=>nav('/admin/approvals')} className="btn"
              style={{ background:'rgba(255,255,255,0.15)', color:'white', border:'1px solid rgba(255,255,255,0.25)', backdropFilter:'blur(4px)', padding:'9px 16px', fontSize:13, flexShrink:0 }}>
              {pendingCount} pending approval{pendingCount>1?'s':''} →
            </button>
          )}
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid-4">
        {STAT_CARDS.map(card => (
          <div key={card.label} className="card" style={{ padding:'18px 20px' }}>
            <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:14 }}>
              <div style={{ width:38, height:38, borderRadius:10, background:card.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:18 }}>{card.icon}</div>
              <span style={{ fontSize:10.5, color:'var(--gray-500)', fontWeight:500 }}>{card.trend}</span>
            </div>
            <div style={{ fontSize:28, fontWeight:800, color:'#18181B', lineHeight:1, letterSpacing:'-0.03em', marginBottom:4 }}>
              {card.getValue(mockSKUs)}
            </div>
            <div style={{ fontSize:12.5, color:'var(--gray-500)', fontWeight:500 }}>{card.label}</div>
          </div>
        ))}
      </div>

      {/* Middle: Recent SKUs + Activity */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 340px', gap:16 }}>
        {/* Recent SKUs */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">Recent SKUs</span>
            <button className="btn btn-ghost btn-sm" onClick={()=>nav('/products/skus')}>View all →</button>
          </div>
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>Name</th>
                  <th>Brand</th>
                  <th>Status</th>
                  <th>Updated</th>
                </tr>
              </thead>
              <tbody>
                {mockSKUs.slice(0,6).map(sku => (
                  <tr key={sku.id} onClick={()=>nav(`/products/skus/${sku.id}`)} style={{ cursor:'pointer' }}>
                    <td><span style={{ fontFamily:'monospace', fontSize:11.5, background:'var(--gray-100)', padding:'2px 7px', borderRadius:5, color:'var(--gray-600)' }}>{sku.skuId}</span></td>
                    <td style={{ fontWeight:500, maxWidth:200 }}>
                      <div style={{ overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{sku.name}</div>
                      <div style={{ fontSize:11, color:'var(--gray-500)' }}>{sku.category}</div>
                    </td>
                    <td style={{ fontSize:12.5 }}>{sku.brand}</td>
                    <td>
                      <span className={`badge badge-dot ${sku.status==='published'?'badge-success':'badge-warning'}`}>
                        {sku.status==='published'?'Published':'Draft'}
                      </span>
                    </td>
                    <td style={{ fontSize:12, color:'var(--gray-500)' }}>{sku.updatedAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity feed */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">Recent Activity</span>
          </div>
          <div style={{ padding:'8px 0' }}>
            {ACTIVITY.map((a,i) => (
              <div key={i} style={{ display:'flex', gap:11, padding:'10px 16px', borderBottom: i<ACTIVITY.length-1?'1px solid var(--gray-100)':'none' }}>
                <div style={{ width:32, height:32, borderRadius:10, background:`${a.color}15`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:14, flexShrink:0 }}>{a.ic}</div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:12.5, color:'#18181B', lineHeight:1.4 }}>
                    <strong>{a.user}</strong> {a.action} <span style={{ color:'var(--gray-600)' }}>{a.target}</span>
                  </div>
                  <div style={{ fontSize:11, color:'var(--gray-400)', marginTop:2 }}>{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom: Companies + Catalog Health */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
        {/* Companies */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">Companies</span>
            <button className="btn btn-ghost btn-sm" onClick={()=>nav('/products/companies')}>Manage →</button>
          </div>
          <div style={{ padding:'4px 0' }}>
            {COMPANIES.map((c,i) => (
              <div key={c.name} style={{ display:'flex', alignItems:'center', gap:12, padding:'11px 18px', borderBottom: i<COMPANIES.length-1?'1px solid var(--gray-100)':'none' }}>
                <div style={{ width:34, height:34, borderRadius:9, background:`${c.color}15`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:14, flexShrink:0 }}>🏢</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, fontWeight:600, color:'#18181B' }}>{c.name}</div>
                  <div style={{ fontSize:11.5, color:'var(--gray-500)', marginTop:1 }}>{c.brands} brands · {c.skus} SKUs</div>
                </div>
                <div style={{ width:50, height:4, background:'var(--gray-100)', borderRadius:99, overflow:'hidden' }}>
                  <div style={{ height:'100%', background:c.color, borderRadius:99, width:`${Math.min(100, c.skus/3.5)}%` }}/>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Catalog Health */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">Catalog Health</span>
            <span className="badge badge-success">Good</span>
          </div>
          <div style={{ padding:'16px 18px', display:'flex', flexDirection:'column', gap:18 }}>
            {HEALTH.map(h => (
              <div key={h.label}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6 }}>
                  <span style={{ fontSize:13, color:'var(--gray-700)' }}>{h.label}</span>
                  <span style={{ fontSize:13, fontWeight:700, color: h.pct>=80?'var(--success)':h.pct>=60?'var(--warning)':'var(--danger)' }}>{h.pct}%</span>
                </div>
                <div style={{ height:6, background:'var(--gray-100)', borderRadius:99, overflow:'hidden' }}>
                  <div style={{ height:'100%', borderRadius:99, background: h.pct>=80?'var(--success)':h.pct>=60?'var(--warning)':'var(--danger)', width:`${h.pct}%`, transition:'width 0.5s ease' }}/>
                </div>
              </div>
            ))}
            <div style={{ background:'var(--gray-50)', borderRadius:10, padding:'11px 13px', display:'flex', gap:9, alignItems:'flex-start', marginTop:4 }}>
              <span style={{ fontSize:16 }}>💡</span>
              <span style={{ fontSize:12, color:'var(--gray-600)', lineHeight:1.55 }}>
                42 SKUs are missing compliance info. <button onClick={()=>nav('/products/skus')} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--brand)', fontWeight:600, padding:0, fontSize:12 }}>Review now →</button>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
