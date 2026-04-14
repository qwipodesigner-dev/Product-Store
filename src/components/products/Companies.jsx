import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

const INIT = [
  { id:1, name:'Nestlé India',   brands:8,  skus:312, users:14, color:'#4F46E5', sector:'FMCG', since:'2019' },
  { id:2, name:'HUL',            brands:6,  skus:287, users:11, color:'#16A34A', sector:'FMCG', since:'2019' },
  { id:3, name:'ITC Limited',    brands:5,  skus:198, users:8,  color:'#D97706', sector:'Diversified', since:'2020' },
  { id:4, name:'Britannia',      brands:4,  skus:145, users:6,  color:'#0891B2', sector:'Food', since:'2020' },
  { id:5, name:'Dabur India',    brands:3,  skus:306, users:9,  color:'#7C3AED', sector:'Healthcare', since:'2021' },
];

export default function Companies() {
  const { addToast } = useApp();
  const [companies, setCompanies] = useState(INIT);
  const [modal, setModal] = useState(false);
  const [form, setForm]   = useState({ name:'', sector:'' });

  const save = () => {
    if (!form.name) return;
    setCompanies(cs => [...cs, { id:Date.now(), ...form, brands:0, skus:0, users:0, color:'#52525B', since:new Date().getFullYear().toString() }]);
    addToast(`Company "${form.name}" added`, 'success');
    setModal(false); setForm({ name:'', sector:'' });
  };

  return (
    <div style={{ maxWidth:1060, margin:'0 auto', display:'flex', flexDirection:'column', gap:16 }}>
      <div style={{ display:'flex', justifyContent:'flex-end' }}>
        <button className="btn btn-primary" onClick={()=>setModal(true)}>+ Add Company</button>
      </div>

      <div className="grid-3">
        {companies.map(c => (
          <div key={c.id} className="card" style={{ padding:0, overflow:'hidden' }}>
            <div style={{ height:5, background:c.color }}/>
            <div style={{ padding:'18px 20px' }}>
              <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:14 }}>
                <div style={{ width:42, height:42, borderRadius:11, background:`${c.color}15`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20 }}>🏢</div>
                <span style={{ fontSize:10.5, color:'var(--gray-500)', fontWeight:500 }}>Since {c.since}</span>
              </div>
              <div style={{ fontSize:15, fontWeight:700, color:'#18181B', marginBottom:4 }}>{c.name}</div>
              <div style={{ fontSize:12, color:'var(--gray-500)', marginBottom:16 }}>{c.sector}</div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:6 }}>
                {[['🏷', c.brands,'Brands'],['📦',c.skus,'SKUs'],['👥',c.users,'Users']].map(([ic,n,l]) => (
                  <div key={l} style={{ textAlign:'center', padding:'8px 4px', background:'var(--gray-50)', borderRadius:8 }}>
                    <div style={{ fontSize:12 }}>{ic}</div>
                    <div style={{ fontSize:14, fontWeight:700, color:c.color, lineHeight:1.2 }}>{n}</div>
                    <div style={{ fontSize:10, color:'var(--gray-500)', fontWeight:500 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ borderTop:'1px solid var(--border)', padding:'10px 16px', background:'var(--gray-50)', display:'flex', justifyContent:'flex-end' }}>
              <button className="btn btn-ghost btn-sm" onClick={()=>addToast(`Viewing ${c.name}`, 'info')}>View Details →</button>
            </div>
          </div>
        ))}
      </div>

      {modal && (
        <div className="modal-overlay" onClick={()=>setModal(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Add Company</div>
              <button className="btn btn-ghost btn-icon" onClick={()=>setModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Company Name <span className="req">*</span></label>
                <input className="form-input" autoFocus placeholder="e.g. Parle Products" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} />
              </div>
              <div className="form-group">
                <label className="form-label">Sector</label>
                <select className="form-select" value={form.sector} onChange={e=>setForm(f=>({...f,sector:e.target.value}))}>
                  <option value="">Select sector</option>
                  {['FMCG','Food','Healthcare','Diversified','Retail'].map(s=><option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={()=>setModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={save} disabled={!form.name}>Add Company</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
