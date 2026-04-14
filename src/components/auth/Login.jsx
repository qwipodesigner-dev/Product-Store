import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const DEMOS = [
  { label:'Admin',       email:'arjun@qwipo.com',  role:'Full access',  color:'#4F46E5', bg:'#EEF2FF', border:'#C7D2FE' },
  { label:'Nestlé User', email:'priya@nestle.com', role:'Edit access',  color:'#16A34A', bg:'#F0FDF4', border:'#BBF7D0' },
  { label:'HUL User',    email:'ravi@hul.com',     role:'View only',    color:'#D97706', bg:'#FFFBEB', border:'#FDE68A' },
];

export default function Login() {
  const [email, setEmail] = useState('');
  const [pass,  setPass]  = useState('');
  const [show,  setShow]  = useState(false);
  const { login, loading, error } = useAuth();
  const navigate = useNavigate();

  const submit = async e => {
    e.preventDefault();
    const r = await login(email, pass);
    if (r.success) navigate('/dashboard');
  };

  return (
    <div style={{ display:'flex', minHeight:'100vh' }}>
      {/* ── Left hero ── */}
      <div style={{ flex:1, background:'linear-gradient(155deg,#0c0c10 0%,#161240 55%,#261959 100%)', display:'flex', alignItems:'center', justifyContent:'center', padding:'48px 44px', overflow:'hidden' }}>
        <div style={{ maxWidth:420, color:'white', width:'100%' }}>
          <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:52 }}>
            <span style={{ fontSize:22 }}>📦</span>
            <span style={{ fontSize:17, fontWeight:800, letterSpacing:'-0.03em' }}>Qwipo</span>
            <span style={{ background:'rgba(255,255,255,0.08)', color:'#A5B4FC', fontSize:10, fontWeight:600, padding:'3px 9px', borderRadius:99, border:'1px solid rgba(165,180,252,0.2)', letterSpacing:'0.05em' }}>Master Catalog</span>
          </div>

          <h1 style={{ fontSize:36, fontWeight:800, lineHeight:1.18, letterSpacing:'-0.03em', marginBottom:14, color:'white' }}>
            One platform.<br/>Every SKU.
          </h1>
          <p style={{ fontSize:14.5, color:'#94A3B8', lineHeight:1.72, marginBottom:36 }}>
            Centralize product data across companies,<br/>brands, and teams — with precision.
          </p>

          <div style={{ display:'flex', flexDirection:'column', gap:11, marginBottom:44 }}>
            {[['📦','Multi-company SKU management'],['🔐','Role-based access control'],['🚀','Draft → Publish workflow'],['🔄','Real-time catalog sync']].map(([ic,tx]) => (
              <div key={tx} style={{ display:'flex', alignItems:'center', gap:11 }}>
                <span style={{ width:30, height:30, background:'rgba(255,255,255,0.06)', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', fontSize:14, flexShrink:0 }}>{ic}</span>
                <span style={{ fontSize:13.5, color:'#CBD5E1' }}>{tx}</span>
              </div>
            ))}
          </div>

          <div style={{ display:'flex', background:'rgba(255,255,255,0.05)', borderRadius:12, border:'1px solid rgba(255,255,255,0.07)', overflow:'hidden' }}>
            {[['1,248','SKUs'],['5','Companies'],['24','Brands']].map(([n,l],i) => (
              <React.Fragment key={l}>
                {i>0 && <div style={{ width:1, background:'rgba(255,255,255,0.07)' }}/>}
                <div style={{ flex:1, padding:'14px 0', textAlign:'center' }}>
                  <div style={{ fontSize:22, fontWeight:800, color:'white', lineHeight:1 }}>{n}</div>
                  <div style={{ fontSize:10, color:'#52525B', marginTop:5, fontWeight:600, textTransform:'uppercase', letterSpacing:'0.06em' }}>{l}</div>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right form ── */}
      <div style={{ width:480, display:'flex', alignItems:'center', justifyContent:'center', padding:'40px 36px', background:'#FAFAFA' }}>
        <div style={{ width:'100%', maxWidth:372 }}>
          <div style={{ marginBottom:28 }}>
            <h2 style={{ fontSize:24, fontWeight:800, color:'#18181B', letterSpacing:'-0.03em' }}>Sign in</h2>
            <p style={{ fontSize:13.5, color:'#71717A', marginTop:4 }}>Welcome back to your catalog</p>
          </div>

          {error && <div style={{ background:'#FEF2F2', border:'1px solid #FECACA', color:'#B91C1C', padding:'9px 13px', borderRadius:8, fontSize:12.5, marginBottom:14, display:'flex', alignItems:'center', gap:7 }}>⚠ {error}</div>}

          <form onSubmit={submit} style={{ display:'flex', flexDirection:'column', gap:14, marginBottom:22 }}>
            <div className="form-group">
              <label className="form-label">Email <span className="req">*</span></label>
              <input className="form-input" type="email" placeholder="you@company.com"
                value={email} onChange={e=>setEmail(e.target.value)} required autoFocus />
            </div>
            <div className="form-group">
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:5 }}>
                <label className="form-label" style={{ margin:0 }}>Password <span className="req">*</span></label>
                <span style={{ fontSize:11.5, color:'var(--brand)', cursor:'pointer', fontWeight:500 }}>Forgot?</span>
              </div>
              <div style={{ position:'relative' }}>
                <input className="form-input" type={show?'text':'password'} placeholder="Enter your password"
                  value={pass} onChange={e=>setPass(e.target.value)} required style={{ paddingRight:38 }} />
                <button type="button" onClick={()=>setShow(v=>!v)}
                  style={{ position:'absolute', right:10, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', cursor:'pointer', color:'#71717A', fontSize:15, padding:3 }}>
                  {show?'🙈':'👁'}
                </button>
              </div>
            </div>
            <button type="submit" className="btn btn-primary"
              style={{ width:'100%', padding:'10px', fontSize:14, fontWeight:600, marginTop:2 }} disabled={loading}>
              {loading ? <><span className="spinner"/>Signing in…</> : 'Continue →'}
            </button>
          </form>

          <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:16 }}>
            <div style={{ flex:1, height:1, background:'var(--border)' }}/>
            <span style={{ fontSize:11, color:'#A1A1AA', fontWeight:500, whiteSpace:'nowrap' }}>or try a demo account</span>
            <div style={{ flex:1, height:1, background:'var(--border)' }}/>
          </div>

          <div style={{ display:'flex', flexDirection:'column', gap:7, marginBottom:22 }}>
            {DEMOS.map(d=>(
              <button key={d.email} onClick={()=>{ setEmail(d.email); setPass('password'); }}
                style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'10px 13px', borderRadius:10, border:`1px solid ${d.border}`, background:d.bg, cursor:'pointer', width:'100%', transition:'opacity 0.15s' }}>
                <div style={{ display:'flex', alignItems:'center', gap:9 }}>
                  <div style={{ width:26, height:26, borderRadius:99, background:d.color, display:'flex', alignItems:'center', justifyContent:'center', fontSize:10, fontWeight:700, color:'white', flexShrink:0 }}>{d.label[0]}</div>
                  <div style={{ textAlign:'left' }}>
                    <div style={{ fontSize:12.5, fontWeight:600, color:d.color }}>{d.label}</div>
                    <div style={{ fontSize:11, color:'#71717A' }}>{d.role} · {d.email}</div>
                  </div>
                </div>
                <span style={{ fontSize:11.5, color:d.color, fontWeight:600 }}>Use →</span>
              </button>
            ))}
          </div>

          <p style={{ textAlign:'center', fontSize:13, color:'#71717A' }}>
            New to Qwipo?{' '}
            <Link to="/register" style={{ color:'var(--brand)', fontWeight:600 }}>Request access</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
