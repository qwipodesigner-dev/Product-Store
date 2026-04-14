import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

const INIT = [
  { id:1, name:'Maggi',             company:'Nestlé India',  skus:42, color:'#DC2626', active:true },
  { id:2, name:'KitKat',            company:'Nestlé India',  skus:18, color:'#D97706', active:true },
  { id:3, name:'Nescafé',           company:'Nestlé India',  skus:24, color:'#B45309', active:true },
  { id:4, name:'Dove',              company:'HUL',           skus:31, color:'#7C3AED', active:true },
  { id:5, name:'Surf Excel',        company:'HUL',           skus:16, color:'#2563EB', active:true },
  { id:6, name:'Lux',               company:'HUL',           skus:22, color:'#DB2777', active:false },
  { id:7, name:'Sunfeast',          company:'ITC Limited',   skus:38, color:'#0891B2', active:true },
  { id:8, name:'Britannia Good Day',company:'Britannia',     skus:29, color:'#16A34A', active:true },
  { id:9, name:'Dabur Honey',       company:'Dabur India',   skus:14, color:'#D97706', active:true },
];

export default function Brands() {
  const { addToast } = useApp();
  const [brands, setBrands] = useState(INIT);
  const [search, setSearch] = useState('');
  const [company, setCo]    = useState('');
  const [modal, setModal]   = useState(null);
  const [form, setForm]     = useState({ name:'', company:'' });

  const companies = [...new Set(INIT.map(b => b.company))];
  const filtered  = brands.filter(b => {
    if (search && !b.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (company && b.company !== company) return false;
    return true;
  });

  const save = () => {
    if (!form.name || !form.company) return;
    if (modal === 'new') {
      setBrands(bs => [...bs, { id:Date.now(), ...form, skus:0, color:'#4F46E5', active:true }]);
      addToast(`Brand "${form.name}" created`, 'success');
    }
    setModal(null); setForm({ name:'', company:'' });
  };

  return (
    <div style={{ maxWidth:960, margin:'0 auto', display:'flex', flexDirection:'column', gap:16 }}>
      {/* Toolbar */}
      <div style={{ display:'flex', alignItems:'center', gap:10, flexWrap:'wrap' }}>
        <div className="search-wrap" style={{ flex:1, minWidth:200, maxWidth:280 }}>
          <span className="search-icon">🔍</span>
          <input className="form-input" placeholder="Search brands…" value={search} onChange={e=>setSearch(e.target.value)} style={{ height:36, fontSize:12.5 }} />
        </div>
        <select className="form-select" value={company} onChange={e=>setCo(e.target.value)} style={{ width:180, height:36, fontSize:12.5 }}>
          <option value="">All companies</option>
          {companies.map(c=><option key={c}>{c}</option>)}
        </select>
        <div style={{ marginLeft:'auto' }}>
          <button className="btn btn-primary" onClick={()=>{ setForm({name:'',company:''}); setModal('new'); }}>+ New Brand</button>
        </div>
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr><th>Brand</th><th>Company</th><th>SKUs</th><th>Status</th><th style={{ width:80 }}>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map(b => (
                <tr key={b.id}>
                  <td>
                    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                      <div style={{ width:34, height:34, borderRadius:9, background:`${b.color}15`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:16, flexShrink:0 }}>🏷</div>
                      <span style={{ fontSize:13.5, fontWeight:600, color:'#18181B' }}>{b.name}</span>
                    </div>
                  </td>
                  <td style={{ fontSize:12.5, color:'var(--gray-600)' }}>{b.company}</td>
                  <td>
                    <span style={{ fontFamily:'monospace', fontSize:12.5, fontWeight:700, color:'var(--brand)' }}>{b.skus}</span>
                    <span style={{ fontSize:11.5, color:'var(--gray-500)'}}> SKUs</span>
                  </td>
                  <td>
                    <span className={`badge badge-dot ${b.active?'badge-success':'badge-secondary'}`}>
                      {b.active?'Active':'Inactive'}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-ghost btn-sm" onClick={()=>addToast(`Edit ${b.name}`, 'info')}>Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modal === 'new' && (
        <div className="modal-overlay" onClick={()=>setModal(null)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">New Brand</div>
              <button className="btn btn-ghost btn-icon" onClick={()=>setModal(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Brand Name <span className="req">*</span></label>
                <input className="form-input" autoFocus placeholder="e.g. Maggi" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} />
              </div>
              <div className="form-group">
                <label className="form-label">Company <span className="req">*</span></label>
                <select className="form-select" value={form.company} onChange={e=>setForm(f=>({...f,company:e.target.value}))}>
                  <option value="">Select company</option>
                  {companies.map(c=><option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={()=>setModal(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={save} disabled={!form.name||!form.company}>Create Brand</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
