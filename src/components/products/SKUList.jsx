import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockSKUs } from '../../data/mockData';
import { useApp } from '../../context/AppContext';

const PAGE_SIZE = 12;

export default function SKUList() {
  const nav = useNavigate();
  const { addToast } = useApp();
  const [search, setSearch]     = useState('');
  const [status, setStatus]     = useState('');
  const [brand,  setBrand]      = useState('');
  const [category, setCat]      = useState('');
  const [selected, setSelected] = useState(new Set());
  const [page, setPage]         = useState(1);

  const brands     = [...new Set(mockSKUs.map(s => s.brand))];
  const categories = [...new Set(mockSKUs.map(s => s.category))];

  const filtered = useMemo(() => mockSKUs.filter(s => {
    if (search && !`${s.name} ${s.skuId} ${s.brand}`.toLowerCase().includes(search.toLowerCase())) return false;
    if (status   && s.status   !== status)   return false;
    if (brand    && s.brand    !== brand)     return false;
    if (category && s.category !== category) return false;
    return true;
  }), [search, status, brand, category]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

  const toggle = id => setSelected(s => { const n = new Set(s); n.has(id)?n.delete(id):n.add(id); return n; });
  const toggleAll = () => {
    if (selected.size === paged.length) setSelected(new Set());
    else setSelected(new Set(paged.map(s => s.id)));
  };

  const publishSelected = () => {
    addToast(`${selected.size} SKU${selected.size>1?'s':''} published to Master Catalog`, 'success');
    setSelected(new Set());
  };

  const clearFilters = () => { setSearch(''); setStatus(''); setBrand(''); setCat(''); setPage(1); };
  const hasFilters = search || status || brand || category;

  return (
    <div style={{ maxWidth:1280, margin:'0 auto', display:'flex', flexDirection:'column', gap:16 }}>
      {/* ── Toolbar ── */}
      <div style={{ display:'flex', alignItems:'center', gap:10, flexWrap:'wrap' }}>
        <div className="search-wrap" style={{ flex:1, minWidth:200, maxWidth:320 }}>
          <span className="search-icon">🔍</span>
          <input className="form-input" placeholder="Search SKU name, ID, brand…"
            value={search} onChange={e=>{setSearch(e.target.value);setPage(1);}} style={{ height:36, fontSize:12.5 }} />
        </div>

        <select className="form-select" value={status} onChange={e=>{setStatus(e.target.value);setPage(1);}} style={{ width:140, height:36, fontSize:12.5 }}>
          <option value="">All statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </select>

        <select className="form-select" value={brand} onChange={e=>{setBrand(e.target.value);setPage(1);}} style={{ width:160, height:36, fontSize:12.5 }}>
          <option value="">All brands</option>
          {brands.map(b=><option key={b} value={b}>{b}</option>)}
        </select>

        <select className="form-select" value={category} onChange={e=>{setCat(e.target.value);setPage(1);}} style={{ width:160, height:36, fontSize:12.5 }}>
          <option value="">All categories</option>
          {categories.map(c=><option key={c} value={c}>{c}</option>)}
        </select>

        {hasFilters && <button className="btn btn-ghost btn-sm" onClick={clearFilters}>✕ Clear</button>}

        <div style={{ marginLeft:'auto', display:'flex', gap:8 }}>
          <button className="btn btn-secondary btn-sm">⬆ Import</button>
          <button className="btn btn-primary" onClick={()=>nav('/products/skus/new')} style={{ fontSize:12.5, padding:'7px 14px' }}>+ New SKU</button>
        </div>
      </div>

      {/* ── Stats pills ── */}
      <div style={{ display:'flex', alignItems:'center', gap:10, flexWrap:'wrap' }}>
        {[
          ['Total', mockSKUs.length, 'var(--gray-700)', 'var(--gray-100)'],
          ['Published', mockSKUs.filter(s=>s.status==='published').length, '#16A34A', '#F0FDF4'],
          ['Draft', mockSKUs.filter(s=>s.status==='draft').length, '#D97706', '#FFFBEB'],
          [`Showing`, filtered.length, 'var(--brand)', 'var(--brand-light)'],
        ].map(([l,n,c,bg]) => (
          <span key={l} style={{ fontSize:12, fontWeight:600, color:c, background:bg, padding:'3px 10px', borderRadius:99, border:`1px solid ${c}22` }}>
            {l}: {n}
          </span>
        ))}
      </div>

      {/* ── Bulk action bar ── */}
      {selected.size > 0 && (
        <div style={{ background:'var(--brand)', color:'white', borderRadius:10, padding:'10px 16px', display:'flex', alignItems:'center', gap:12 }}>
          <span style={{ fontSize:13, fontWeight:600 }}>{selected.size} SKU{selected.size>1?'s':''} selected</span>
          <div style={{ width:1, height:16, background:'rgba(255,255,255,0.3)' }}/>
          <button onClick={publishSelected} style={{ background:'rgba(255,255,255,0.15)', border:'1px solid rgba(255,255,255,0.3)', color:'white', borderRadius:6, padding:'5px 12px', fontSize:12.5, cursor:'pointer', fontWeight:500 }}>
            🚀 Publish Selected
          </button>
          <button onClick={()=>setSelected(new Set())} style={{ background:'none', border:'none', color:'rgba(255,255,255,0.7)', cursor:'pointer', fontSize:12.5, marginLeft:'auto' }}>
            Clear ✕
          </button>
        </div>
      )}

      {/* ── Table ── */}
      <div className="card" style={{ overflow:'hidden' }}>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th style={{ width:40 }}>
                  <input type="checkbox" checked={selected.size===paged.length && paged.length>0}
                    onChange={toggleAll} style={{ accentColor:'var(--brand)', cursor:'pointer' }} />
                </th>
                <th>SKU ID</th>
                <th>Product</th>
                <th>Brand</th>
                <th>Category</th>
                <th>MRP</th>
                <th>Status</th>
                <th>Updated</th>
                <th style={{ width:80 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paged.length === 0 ? (
                <tr>
                  <td colSpan={9}>
                    <div className="empty-state">
                      <div className="empty-icon">📭</div>
                      <div className="empty-title">No SKUs found</div>
                      <div className="empty-desc">Try adjusting your search or filters, or add a new SKU.</div>
                      <button className="btn btn-primary" onClick={()=>nav('/products/skus/new')}>+ New SKU</button>
                    </div>
                  </td>
                </tr>
              ) : paged.map(sku => (
                <tr key={sku.id} style={{ cursor:'pointer' }} onClick={()=>nav(`/products/skus/${sku.id}`)}>
                  <td onClick={e=>e.stopPropagation()}>
                    <input type="checkbox" checked={selected.has(sku.id)} onChange={()=>toggle(sku.id)}
                      style={{ accentColor:'var(--brand)', cursor:'pointer' }} />
                  </td>
                  <td>
                    <span style={{ fontFamily:'monospace', fontSize:11.5, background:'var(--gray-100)', padding:'2px 7px', borderRadius:5, color:'var(--gray-600)', whiteSpace:'nowrap' }}>
                      {sku.skuId}
                    </span>
                  </td>
                  <td>
                    <div style={{ fontWeight:500, fontSize:13, color:'#18181B', maxWidth:200, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{sku.name}</div>
                    <div style={{ fontSize:11, color:'var(--gray-500)', marginTop:1 }}>{sku.subCategory}</div>
                  </td>
                  <td style={{ fontSize:12.5, whiteSpace:'nowrap' }}>{sku.brand}</td>
                  <td>
                    <span style={{ fontSize:11.5, background:'var(--gray-100)', color:'var(--gray-600)', padding:'2px 8px', borderRadius:6, fontWeight:500, whiteSpace:'nowrap' }}>{sku.category}</span>
                  </td>
                  <td style={{ fontSize:13, fontWeight:600, color:'#18181B', whiteSpace:'nowrap' }}>₹{sku.mrp}</td>
                  <td>
                    <span className={`badge badge-dot ${sku.status==='published'?'badge-success':'badge-warning'}`}>
                      {sku.status==='published'?'Published':'Draft'}
                    </span>
                  </td>
                  <td style={{ fontSize:11.5, color:'var(--gray-500)', whiteSpace:'nowrap' }}>{sku.updatedAt}</td>
                  <td onClick={e=>e.stopPropagation()}>
                    <div style={{ display:'flex', gap:4, opacity:0, transition:'opacity 0.12s' }}
                      onMouseOver={e=>{e.currentTarget.style.opacity=1}}
                      onMouseOut={e=>{e.currentTarget.style.opacity=0}}>
                      <button className="btn btn-ghost btn-icon-sm" title="View" onClick={()=>nav(`/products/skus/${sku.id}`)}>👁</button>
                      <button className="btn btn-ghost btn-icon-sm" title="Edit" onClick={()=>nav(`/products/skus/${sku.id}`)}>✏️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="card-footer" style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:12, flexWrap:'wrap' }}>
            <span style={{ fontSize:12.5, color:'var(--gray-500)' }}>
              Showing {(page-1)*PAGE_SIZE+1}–{Math.min(page*PAGE_SIZE, filtered.length)} of {filtered.length}
            </span>
            <div style={{ display:'flex', gap:4 }}>
              <button className="btn btn-secondary btn-sm" onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1}>← Prev</button>
              {Array.from({length:totalPages},(_,i)=>i+1).filter(p=>Math.abs(p-page)<=2).map(p=>(
                <button key={p} className={`btn btn-sm ${p===page?'btn-primary':'btn-secondary'}`} onClick={()=>setPage(p)}>{p}</button>
              ))}
              <button className="btn btn-secondary btn-sm" onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages}>Next →</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
