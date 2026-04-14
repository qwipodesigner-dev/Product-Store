import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

const INIT = [
  { id:1, name:'Sachet',    icon:'🧂', desc:'Small single-serve pouch',      skus:142, color:'#4F46E5' },
  { id:2, name:'Packet',    icon:'📦', desc:'Standard retail packaging',      skus:287, color:'#D97706' },
  { id:3, name:'Bottle',    icon:'🍾', desc:'Liquid / beverage container',    skus:98,  color:'#0891B2' },
  { id:4, name:'Carton',    icon:'📫', desc:'Bulk / multi-pack carton box',   skus:54,  color:'#16A34A' },
  { id:5, name:'Tin',       icon:'🥫', desc:'Metal container for preserves',  skus:31,  color:'#DC2626' },
  { id:6, name:'Pouch',     icon:'🛍',  desc:'Stand-up or zip-lock pouch',    skus:76,  color:'#7C3AED' },
  { id:7, name:'Tube',      icon:'🪥', desc:'Squeeze tube for creams/gels',  skus:44,  color:'#DB2777' },
  { id:8, name:'Jar',       icon:'🫙', desc:'Wide-mouth glass or plastic jar',skus:38,  color:'#B45309' },
];

export default function PackagingUnits() {
  const { addToast } = useApp();
  const [units, setUnits] = useState(INIT);
  const [modal, setModal] = useState(false);
  const [form, setForm]   = useState({ name:'', icon:'📦', desc:'' });

  const save = () => {
    if (!form.name) return;
    setUnits(us => [...us, { id:Date.now(), ...form, skus:0, color:'#52525B' }]);
    addToast(`Packaging unit "${form.name}" added`, 'success');
    setModal(false); setForm({ name:'', icon:'📦', desc:'' });
  };

  return (
    <div style={{ maxWidth:1060, margin:'0 auto', display:'flex', flexDirection:'column', gap:16 }}>
      <div style={{ display:'flex', justifyContent:'flex-end' }}>
        <button className="btn btn-primary" onClick={()=>setModal(true)}>+ New Unit</button>
      </div>

      <div className="grid-4">
        {units.map(u => (
          <div key={u.id} className="card" style={{ padding:'18px 20px' }}>
            <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:12 }}>
              <div style={{ width:44, height:44, borderRadius:12, background:`${u.color}15`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:22 }}>{u.icon}</div>
              <span style={{ fontSize:12, fontWeight:700, color:u.color }}>{u.skus} SKUs</span>
            </div>
            <div style={{ fontSize:14, fontWeight:700, color:'#18181B', marginBottom:4 }}>{u.name}</div>
            <div style={{ fontSize:12, color:'var(--gray-500)', lineHeight:1.5, marginBottom:14 }}>{u.desc}</div>
            <button className="btn btn-ghost btn-sm" style={{ width:'100%' }} onClick={()=>addToast(`Edit ${u.name}`, 'info')}>Edit</button>
          </div>
        ))}
      </div>

      {modal && (
        <div className="modal-overlay" onClick={()=>setModal(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">New Packaging Unit</div>
              <button className="btn btn-ghost btn-icon" onClick={()=>setModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Name <span className="req">*</span></label>
                <input className="form-input" autoFocus placeholder="e.g. Blister Pack" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} />
              </div>
              <div className="form-group">
                <label className="form-label">Emoji Icon</label>
                <input className="form-input" placeholder="Paste an emoji" value={form.icon} onChange={e=>setForm(f=>({...f,icon:e.target.value}))} style={{ fontSize:22 }} />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <input className="form-input" placeholder="Short description" value={form.desc} onChange={e=>setForm(f=>({...f,desc:e.target.value}))} />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={()=>setModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={save} disabled={!form.name}>Create</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
