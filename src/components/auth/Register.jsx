import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const PURPOSES = ['Manage product catalog','Data entry & operations','Brand/marketing team','Vendor/supplier','Analytics & reporting','Other'];

export default function Register() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ company:'', email:'', password:'', purpose:'' });
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = async e => {
    e.preventDefault();
    if (step === 1) { setStep(2); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setDone(true);
  };

  if (done) return (
    <div style={{ minHeight:'100vh', background:'#FAFAFA', display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <div style={{ textAlign:'center', maxWidth:360 }}>
        <div style={{ width:64, height:64, background:'#F0FDF4', border:'1px solid #BBF7D0', borderRadius:99, display:'flex', alignItems:'center', justifyContent:'center', fontSize:28, margin:'0 auto 20px' }}>✅</div>
        <h2 style={{ fontSize:22, fontWeight:800, color:'#18181B', letterSpacing:'-0.03em', marginBottom:8 }}>Request submitted!</h2>
        <p style={{ fontSize:13.5, color:'#71717A', lineHeight:1.7, marginBottom:28 }}>
          An admin will review your request and grant access. You'll receive an email once approved.
        </p>
        <button className="btn btn-primary" onClick={() => nav('/')} style={{ width:'100%', padding:'10px', fontSize:14, fontWeight:600 }}>Back to Sign in</button>
      </div>
    </div>
  );

  return (
    <div style={{ minHeight:'100vh', background:'linear-gradient(155deg,#0c0c10 0%,#161240 55%,#261959 100%)', display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <div style={{ width:'100%', maxWidth:420 }}>
        {/* Logo */}
        <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:32, justifyContent:'center' }}>
          <span style={{ fontSize:22 }}>📦</span>
          <span style={{ fontSize:17, fontWeight:800, color:'white', letterSpacing:'-0.03em' }}>Qwipo</span>
          <span style={{ background:'rgba(255,255,255,0.08)', color:'#A5B4FC', fontSize:10, fontWeight:600, padding:'3px 9px', borderRadius:99, border:'1px solid rgba(165,180,252,0.2)' }}>Master Catalog</span>
        </div>

        {/* Card */}
        <div style={{ background:'white', borderRadius:20, padding:'28px 28px 24px', boxShadow:'0 24px 48px rgba(0,0,0,0.18)' }}>
          {/* Stepper */}
          <div style={{ display:'flex', alignItems:'center', gap:0, marginBottom:28 }}>
            {['Account Info','Access Request'].map((label, i) => {
              const active = i+1 === step, done2 = i+1 < step;
              return (
                <React.Fragment key={label}>
                  <div style={{ display:'flex', flexDirection:'column', alignItems:'center', flex:1 }}>
                    <div style={{ width:28, height:28, borderRadius:99, background: done2 ? '#16A34A' : active ? '#4F46E5' : '#E4E4E7', color: (done2||active)?'white':'#A1A1AA', display:'flex', alignItems:'center', justifyContent:'center', fontSize:11, fontWeight:700, marginBottom:4 }}>
                      {done2 ? '✓' : i+1}
                    </div>
                    <span style={{ fontSize:10.5, fontWeight:500, color: active?'#18181B':'#A1A1AA', textAlign:'center', letterSpacing:'0.01em' }}>{label}</span>
                  </div>
                  {i < 1 && <div style={{ flex:1, height:1, background: step>1?'#16A34A':'#E4E4E7', marginBottom:18, maxWidth:40 }}/>}
                </React.Fragment>
              );
            })}
          </div>

          <h2 style={{ fontSize:18, fontWeight:700, color:'#18181B', marginBottom:4 }}>
            {step===1 ? 'Create your account' : 'Tell us about yourself'}
          </h2>
          <p style={{ fontSize:12.5, color:'#71717A', marginBottom:22 }}>
            {step===1 ? 'Your access will be reviewed by an admin.' : 'Help us set up the right permissions for you.'}
          </p>

          <form onSubmit={submit} style={{ display:'flex', flexDirection:'column', gap:14 }}>
            {step === 1 && <>
              <div className="form-group">
                <label className="form-label">Company Name <span className="req">*</span></label>
                <input className="form-input" placeholder="e.g. Nestlé India" value={form.company} onChange={set('company')} required />
              </div>
              <div className="form-group">
                <label className="form-label">Work Email <span className="req">*</span></label>
                <input className="form-input" type="email" placeholder="you@company.com" value={form.email} onChange={set('email')} required />
              </div>
              <div className="form-group">
                <label className="form-label">Password <span className="req">*</span></label>
                <input className="form-input" type="password" placeholder="Min. 8 characters" value={form.password} onChange={set('password')} required minLength={8} />
                <span className="form-hint">Use 8+ characters with a mix of letters and numbers</span>
              </div>
            </>}

            {step === 2 && <>
              <div className="form-group">
                <label className="form-label">Purpose of using platform <span className="req">*</span></label>
                <select className="form-select" value={form.purpose} onChange={set('purpose')} required>
                  <option value="">Select a purpose…</option>
                  {PURPOSES.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div style={{ background:'#F4F4F5', borderRadius:10, padding:'12px 14px', fontSize:12.5, color:'#52525B', lineHeight:1.6 }}>
                📋 <strong>What happens next?</strong> An admin will review your request, assign company access and permissions, then notify you via email.
              </div>
            </>}

            <div style={{ display:'flex', gap:8, marginTop:4 }}>
              {step === 2 && (
                <button type="button" className="btn btn-secondary" onClick={() => setStep(1)} style={{ flex:1, padding:'10px', fontWeight:600 }}>← Back</button>
              )}
              <button type="submit" className="btn btn-primary" style={{ flex:1, padding:'10px', fontSize:14, fontWeight:600 }} disabled={loading}>
                {loading ? <><span className="spinner"/>Submitting…</> : step===1 ? 'Continue →' : 'Submit Request'}
              </button>
            </div>
          </form>

          <p style={{ textAlign:'center', fontSize:13, color:'#71717A', marginTop:18 }}>
            Already have access? <Link to="/" style={{ color:'var(--brand)', fontWeight:600 }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
