import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

const INIT = [
  { id:1, name:'Weight',   type:'Physical', options:['50g','70g','100g','200g','500g','1kg'], skus:142 },
  { id:2, name:'Flavour',  type:'Taste',    options:['Masala','Chicken','Tomato','Cheese','Original'], skus:98 },
  { id:3, name:'Pack Size',type:'Pack',     options:['Single','Twin Pack','Family Pack','Value Pack'], skus:87 },
  { id:4, name:'Colour',   type:'Visual',   options:['Red','Blue','Green','White','Black'], skus:54 },
  { id:5, name:'Volume',   type:'Physical', options:['100ml','200ml','500ml','1L','2L'], skus:76 },
];

export default function Variants() {
  const { addToast } = useApp();
  const [variants, setVariants] = useState(INIT);
  const [modal, setModal] = useState(null);
  const [form, setForm]   = useState({ name:'', type:'', options:'' });

  const save = () => {
    if (!form.name || !form.type) return;
    setVariants(vs => [...vs, { id:Date.now(), name:form.name, type:form.type, options:form.options.split(',').map(s=>s.trim()).filter(Boolean), skus:0 }]);
    addToast(`Variant "${form.name}" created`, 'success');
    setModal(null);
  };

  const TYPE_COLORS = { Physical:'#4F46E5', Taste:'#D97706', Pack:'#16A34A', Visual:'#DB2777', default:'#52525B' };

  return (
    <div style={{ maxWidth:960, margin:'0 auto', display:'flex', flexDirection:'column', gap:16 }}>
      <div style={{ display:'flex', justifyContent:'flex-end' }}>
        <button className="btn btn-primary" onClick={()=>{ setForm({name:'',type:'',options:''}); setModal(true); }}>+ New Variant Type</button>
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table className="table">
            <thead><tr><th>Variant Type</th><th>Category</th><th>Options</th><th>SKUs</th><th>Actions</th></tr></thead>
            <tbody>
              {variants.map(v => {
                const c = TYPE_COLORS[v.type] || TYPE_COLORS.default;
                return (
                  <tr key={v.id}>
                    <td style={{ fontWeight:600, fontSize:13.5 }}>{v.name}</td>
                    <td><span style={{ fontSize:11, fontWeight:600, padding:'2px 8px', borderRadius:99, background:`${c}15`, color:c, border:`1px solid ${c}25` }}>{v.type}</span></td>
                    <td>
                      <div style={{ display:'flex', flexWrap:'wrap', gap:4 }}>
                        {v.options.slice(0,4).map(o => <span key={o} style={{ fontSize:11, padding:'1px 7px', borderRadius:99, background:'var(--gray-100)', color:'var(--gray-700)', border:'1px solid var(--border)' }}>{o}</span>)}
                        {v.options.length > 4 && <span style={{ fontSize:11, color:'var(--gray-500)' }}>+{v.options.length-4}</span>}
                      </div>
                    </td>
                    <td style={{ fontSize:13, fontWeight:600, color:'var(--brand)' }}>{v.skus}</td>
                    <td><button className="btn btn-ghost btn-sm" onClick={()=>addToast(`Edit ${v.name}`, 'info')}>Edit</button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={()=>setModal(null)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">New Variant Type</div>
              <button className="btn btn-ghost btn-icon" onClick={()=>setModal(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Variant Name <span className="req">*</span></label>
                <input className="form-input" autoFocus placeholder="e.g. Size, Flavour, Colour" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} />
              </div>
              <div className="form-group">
                <label className="form-label">Type <span className="req">*</span></label>
                <select className="form-select" value={form.type} onChange={e=>setForm(f=>({...f,type:e.target.value}))}>
                  <option value="">Select type</option>
                  {['Physical','Taste','Pack','Visual','Other'].map(t=><option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Options (comma-separated)</label>
                <input className="form-input" placeholder="e.g. Small, Medium, Large" value={form.options} onChange={e=>setForm(f=>({...f,options:e.target.value}))} />
                <span className="form-hint">Separate each option with a comma</span>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={()=>setModal(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={save} disabled={!form.name||!form.type}>Create</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
