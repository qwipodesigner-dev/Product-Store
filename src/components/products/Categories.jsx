import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

const INIT = [
  { id:1, name:'Food & Beverages', icon:'🍔', sub:['Instant Noodles','Beverages','Dairy','Sauces'], count:312, color:'#4F46E5' },
  { id:2, name:'Personal Care',    icon:'🧴', sub:['Soaps','Shampoos','Skincare','Deodorants'],     count:198, color:'#0891B2' },
  { id:3, name:'Home Care',        icon:'🏠', sub:['Detergents','Cleaners','Dishwash'],             count:145, color:'#16A34A' },
  { id:4, name:'Confectionery',    icon:'🍫', sub:['Chocolates','Biscuits','Candies','Wafers'],     count:287, color:'#D97706' },
  { id:5, name:'Snacks',           icon:'🍿', sub:['Chips','Namkeen','Popcorn'],                   count:94,  color:'#7C3AED' },
];

export default function Categories() {
  const { addToast } = useApp();
  const [cats, setCats]     = useState(INIT);
  const [active, setActive] = useState(1);
  const [modal, setModal]   = useState(false);
  const [form, setForm]     = useState({ name:'', parent:'' });

  const cat = cats.find(c => c.id === active);

  const save = () => {
    if (!form.name.trim()) return;
    if (form.parent) {
      setCats(cs => cs.map(c => c.id === Number(form.parent) ? { ...c, sub:[...c.sub, form.name] } : c));
      addToast(`Sub-category "${form.name}" added`, 'success');
    } else {
      setCats(cs => [...cs, { id:Date.now(), name:form.name, icon:'📂', sub:[], count:0, color:'#52525B' }]);
      addToast(`Category "${form.name}" created`, 'success');
    }
    setModal(false); setForm({ name:'', parent:'' });
  };

  return (
    <div style={{ maxWidth:1060, margin:'0 auto' }}>
      <div style={{ display:'flex', justifyContent:'flex-end', marginBottom:16 }}>
        <button className="btn btn-primary" onClick={()=>setModal(true)}>+ New Category</button>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'260px 1fr', gap:14 }}>
        {/* Tree panel */}
        <div className="card" style={{ overflow:'hidden' }}>
          <div className="card-header"><span className="card-title">Categories</span></div>
          <div style={{ padding:'8px 0' }}>
            {cats.map(c => (
              <button key={c.id} onClick={()=>setActive(c.id)}
                style={{ width:'100%', display:'flex', alignItems:'center', gap:10, padding:'10px 14px', background:active===c.id?'var(--brand-light)':'transparent', border:'none', borderLeft:`3px solid ${active===c.id?'var(--brand)':'transparent'}`, cursor:'pointer', transition:'all 0.12s', textAlign:'left' }}>
                <span style={{ fontSize:16 }}>{c.icon}</span>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:13, fontWeight:active===c.id?600:400, color:active===c.id?'var(--brand)':'var(--gray-800)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{c.name}</div>
                  <div style={{ fontSize:11, color:'var(--gray-500)' }}>{c.sub.length} sub-categories</div>
                </div>
                <span style={{ fontSize:11, color:'var(--gray-400)', background:'var(--gray-100)', padding:'1px 7px', borderRadius:99 }}>{c.count}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Detail panel */}
        <div className="card">
          <div className="card-header">
            <div style={{ display:'flex', alignItems:'center', gap:10 }}>
              <span style={{ fontSize:22 }}>{cat?.icon}</span>
              <div>
                <div className="card-title">{cat?.name}</div>
                <div style={{ fontSize:12, color:'var(--gray-500)' }}>{cat?.count} SKUs in this category</div>
              </div>
            </div>
            <span className="badge badge-primary">{cat?.sub.length} sub-categories</span>
          </div>
          <div className="card-body">
            <div className="grid-3">
              {cat?.sub.map(s => (
                <div key={s} style={{ display:'flex', alignItems:'center', justify:'space-between', padding:'12px 14px', background:'var(--gray-50)', borderRadius:10, border:'1px solid var(--border)', gap:10 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:9 }}>
                    <div style={{ width:28, height:28, borderRadius:7, background:`${cat.color}15`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:13 }}>📂</div>
                    <span style={{ fontSize:13, fontWeight:500, color:'var(--gray-800)' }}>{s}</span>
                  </div>
                </div>
              ))}
              <button onClick={()=>{ setForm({name:'',parent:String(cat.id)}); setModal(true); }}
                style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:7, padding:'12px 14px', background:'transparent', borderRadius:10, border:`2px dashed var(--border)`, cursor:'pointer', fontSize:13, color:'var(--gray-500)', transition:'all 0.12s' }}
                onMouseOver={e=>{e.currentTarget.style.borderColor='var(--brand)';e.currentTarget.style.color='var(--brand)';}}
                onMouseOut={e=>{e.currentTarget.style.borderColor='var(--border)';e.currentTarget.style.color='var(--gray-500)';}}>
                + Add Sub-category
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modal && (
        <div className="modal-overlay" onClick={()=>setModal(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">{form.parent ? 'Add Sub-category' : 'New Category'}</div>
              <button className="btn btn-ghost btn-icon" onClick={()=>setModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              {!form.parent && (
                <div className="form-group">
                  <label className="form-label">Parent Category (leave empty for top-level)</label>
                  <select className="form-select" value={form.parent} onChange={e=>setForm(f=>({...f,parent:e.target.value}))}>
                    <option value="">Top-level category</option>
                    {cats.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
              )}
              <div className="form-group">
                <label className="form-label">Name <span className="req">*</span></label>
                <input className="form-input" autoFocus placeholder="Category name" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={()=>setModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={save} disabled={!form.name.trim()}>Create</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
