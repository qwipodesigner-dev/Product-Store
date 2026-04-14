import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockSKUs } from '../../data/mockData';
import { useApp } from '../../context/AppContext';

const SECTIONS = [
  { id:'basic',      icon:'🏢', color:'#EEF2FF', label:'Basic Product Classification',    fields:['company','brand','category','subCategory','skuName'] },
  { id:'content',    icon:'📝', color:'#F0FDF4', label:'Product Content & Description',   fields:['shortDesc','longDesc'] },
  { id:'variants',   icon:'📦', color:'#FFFBEB', label:'Variants & Packaging',            fields:['quantity','packageDetails','dimensions'] },
  { id:'media',      icon:'🖼',  color:'#F0F9FF', label:'Media & Visuals',                fields:['images'] },
  { id:'shelf',      icon:'📅', color:'#FFF7ED', label:'Shelf & Lifecycle Info',          fields:['mfgDate','expiryDate'] },
  { id:'pricing',    icon:'💰', color:'#F0FDF4', label:'Pricing & Commercials',           fields:['mrp','sellingPrice','offer'] },
  { id:'compliance', icon:'🧾', color:'#FEF2F2', label:'Compliance & Legal',              fields:['fssai','hsnCode'] },
  { id:'ingredients',icon:'🧪', color:'#F5F3FF', label:'Ingredients & Composition',      fields:['ingredients','nutrition'] },
  { id:'mfg',        icon:'🏭', color:'#FFF7ED', label:'Manufacturing & Branding Info',  fields:['mfgBy','marketedBy'] },
  { id:'logistics',  icon:'🚚', color:'#F0F9FF', label:'Logistics & Delivery',           fields:['returnable','cancellable','deliveryTime'] },
  { id:'seller',     icon:'📊', color:'#F4F4F5', label:'Seller / Operational Attributes',fields:['uom','upc','weight','keywords'] },
  { id:'custom',     icon:'📌', color:'#FDF4FF', label:'Additional Custom Data',         fields:['customFields'] },
];

function SectionPanel({ section, open, onToggle, children }) {
  return (
    <div className="section-panel">
      <div className="section-panel-header" onClick={onToggle}>
        <div className="section-panel-title">
          <span className="section-panel-icon" style={{ background:section.color }}>{section.icon}</span>
          {section.label}
        </div>
        <span className={`section-panel-chevron ${open?'open':''}`}>▼</span>
      </div>
      {open && <div className="section-panel-body">{children}</div>}
    </div>
  );
}

const COMPLETENESS = [
  { label:'Basic Info',    key:'basic',      check: f => f.company && f.brand && f.category },
  { label:'Description',   key:'content',    check: f => f.shortDesc },
  { label:'Pricing',       key:'pricing',    check: f => f.mrp },
  { label:'Images',        key:'media',      check: f => (f.images||[]).length > 0 },
  { label:'Compliance',    key:'compliance', check: f => f.fssai || f.hsnCode },
  { label:'Ingredients',   key:'ingredients',check: f => f.ingredients },
];

export default function SKUDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const { addToast } = useApp();
  const isNew = id === 'new';

  const existing = isNew ? null : mockSKUs.find(s => s.id === id);

  const [form, setForm] = useState({
    company: existing?.company || '',
    brand:   existing?.brand || '',
    category:existing?.category || '',
    subCategory: existing?.subCategory || '',
    skuName: existing?.skuName || existing?.name || '',
    shortDesc: existing?.shortDesc || '',
    longDesc:  existing?.longDesc  || '',
    quantity:  existing?.quantity  || '',
    packageDetails: existing?.packageDetails || '',
    dimensions: '',
    images: [],
    mfgDate: '', expiryDate: '',
    mrp:     existing?.mrp?.toString()  || '',
    sellingPrice: existing?.sellingPrice?.toString() || '',
    offer: '',
    fssai: existing?.fssai || '',
    hsnCode: existing?.hsnCode || '',
    ingredients: existing?.ingredients || existing?.ingredients || '',
    nutrition: '',
    mfgBy: existing?.mfgBy || '',
    marketedBy: existing?.marketedBy || '',
    returnable: 'yes', cancellable: 'yes', deliveryTime: '',
    uom: '', upc: '', weight: '', keywords: '',
    customFields: [],
    status: existing?.status || 'draft',
  });

  const [open, setOpen] = useState({ basic:true, content:true, variants:true, media:true, shelf:true, pricing:true, compliance:true, ingredients:true, mfg:true, logistics:true, seller:true, custom:true });
  const [saving, setSaving]   = useState(false);
  const [publishing, setPub]  = useState(false);
  const [tags, setTags]       = useState(Array.isArray(existing?.keywords) ? existing.keywords : (existing?.keywords?.split(',').filter(Boolean) || []));
  const [tagInput, setTagInput] = useState('');

  const set = k => e => setForm(f => ({ ...f, [k]: typeof e === 'string' ? e : e.target.value }));
  const toggleSection = id => setOpen(o => ({ ...o, [id]: !o[id] }));

  const done = COMPLETENESS.filter(c => c.check(form)).length;
  const pct  = Math.round((done / COMPLETENESS.length) * 100);

  const saveDraft = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 700));
    setSaving(false);
    addToast('Draft saved successfully', 'success');
  };

  const publish = async () => {
    if (pct < 50) { addToast('Complete at least 50% of the form before publishing', 'error'); return; }
    setPub(true);
    await new Promise(r => setTimeout(r, 1000));
    setPub(false);
    setForm(f => ({ ...f, status:'published' }));
    addToast('SKU published to Master Catalog 🚀', 'success');
  };

  const addTag = e => {
    if ((e.key === 'Enter' || e.key === ',') && tagInput.trim()) {
      e.preventDefault();
      setTags(t => [...new Set([...t, tagInput.trim()])]);
      setTagInput('');
    }
  };

  return (
    <div style={{ maxWidth:1160, margin:'0 auto' }}>
      {/* ── Sub-header ── */}
      <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:20, flexWrap:'wrap' }}>
        <button className="btn btn-ghost btn-sm" onClick={()=>nav('/products/skus')} style={{ gap:5 }}>
          ← Back
        </button>
        <div style={{ display:'flex', alignItems:'center', gap:8, flex:1, flexWrap:'wrap' }}>
          {!isNew && <span style={{ fontFamily:'monospace', fontSize:12, background:'var(--gray-100)', padding:'3px 9px', borderRadius:6, color:'var(--gray-600)' }}>{existing?.skuId}</span>}
          <span className={`badge badge-dot ${form.status==='published'?'badge-success':'badge-warning'}`}>
            {form.status==='published'?'Published':'Draft'}
          </span>
          {!isNew && <span style={{ fontSize:11.5, color:'var(--gray-400)' }}>v1.0 · Updated {existing?.updatedAt}</span>}
        </div>
        <div style={{ display:'flex', gap:8 }}>
          <button className="btn btn-secondary" onClick={saveDraft} disabled={saving}>
            {saving ? <><span className="spinner spinner-dark"/>Saving…</> : '💾 Save Draft'}
          </button>
          <button className="btn btn-primary" onClick={publish} disabled={publishing || form.status==='published'}>
            {publishing ? <><span className="spinner"/>Publishing…</> : form.status==='published'?'✓ Published':'🚀 Publish'}
          </button>
        </div>
      </div>

      {/* ── Body ── */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 280px', gap:16, alignItems:'start' }}>

        {/* Left: sections */}
        <div>
          {/* 1. Basic */}
          <SectionPanel section={SECTIONS[0]} open={!!open.basic} onToggle={()=>toggleSection('basic')}>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Company <span className="req">*</span></label>
                <select className="form-select" value={form.company} onChange={set('company')}>
                  <option value="">Select company</option>
                  {['Nestlé India','HUL','ITC Limited','Britannia','Dabur India'].map(c=><option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Brand <span className="req">*</span></label>
                <select className="form-select" value={form.brand} onChange={set('brand')}>
                  <option value="">Select brand</option>
                  {['Maggi','KitKat','Munch','Dove','Surf Excel','Lux','Sunfeast','Britannia Good Day','Dabur Honey'].map(b=><option key={b}>{b}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Category <span className="req">*</span></label>
                <select className="form-select" value={form.category} onChange={set('category')}>
                  <option value="">Select category</option>
                  {['Food & Beverages','Personal Care','Home Care','Confectionery','Dairy','Snacks'].map(c=><option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Sub-category</label>
                <input className="form-input" placeholder="e.g. Instant Noodles" value={form.subCategory} onChange={set('subCategory')} />
              </div>
              <div className="form-group" style={{ gridColumn:'1/-1' }}>
                <label className="form-label">SKU Name <span className="req">*</span></label>
                <input className="form-input" placeholder="e.g. Maggi 2-Minute Noodles Masala 70g" value={form.skuName} onChange={set('skuName')} />
              </div>
            </div>
          </SectionPanel>

          {/* 2. Content */}
          <SectionPanel section={SECTIONS[1]} open={!!open.content} onToggle={()=>toggleSection('content')}>
            <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
              <div className="form-group">
                <label className="form-label">Short Description</label>
                <input className="form-input" placeholder="One-line product summary (max 120 chars)" value={form.shortDesc} onChange={set('shortDesc')} maxLength={120} />
                <span className="form-hint">{form.shortDesc.length}/120 characters</span>
              </div>
              <div className="form-group">
                <label className="form-label">Long Description</label>
                <textarea className="form-textarea" rows={4} placeholder="Full product description for catalog display…" value={form.longDesc} onChange={set('longDesc')} style={{ minHeight:100 }} />
              </div>
            </div>
          </SectionPanel>

          {/* 3. Variants */}
          <SectionPanel section={SECTIONS[2]} open={!!open.variants} onToggle={()=>toggleSection('variants')}>
            <div className="grid-3">
              <div className="form-group">
                <label className="form-label">Quantity / Weight</label>
                <input className="form-input" placeholder="e.g. 70g, 1L" value={form.quantity} onChange={set('quantity')} />
              </div>
              <div className="form-group">
                <label className="form-label">Package Details</label>
                <input className="form-input" placeholder="e.g. Packet, Carton" value={form.packageDetails} onChange={set('packageDetails')} />
              </div>
              <div className="form-group">
                <label className="form-label">Product Dimensions</label>
                <input className="form-input" placeholder="L × W × H cm" value={form.dimensions} onChange={set('dimensions')} />
              </div>
            </div>
          </SectionPanel>

          {/* 4. Media */}
          <SectionPanel section={SECTIONS[3]} open={!!open.media} onToggle={()=>toggleSection('media')}>
            <div className="upload-zone">
              <div style={{ fontSize:28, marginBottom:8, opacity:0.5 }}>🖼</div>
              <div style={{ fontSize:13.5, fontWeight:600, color:'var(--gray-700)', marginBottom:3 }}>Drag & drop images here</div>
              <div style={{ fontSize:12, color:'var(--gray-500)', marginBottom:14 }}>PNG, JPG up to 5MB · Recommended: 800×800px</div>
              <button className="btn btn-secondary btn-sm">Browse files</button>
            </div>
            {form.images.length > 0 && (
              <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginTop:12 }}>
                {form.images.map((img,i) => (
                  <div key={i} style={{ width:72, height:72, borderRadius:8, border:'1px solid var(--border)', background:'var(--gray-50)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:22, overflow:'hidden' }}>📷</div>
                ))}
              </div>
            )}
          </SectionPanel>

          {/* 5. Shelf */}
          <SectionPanel section={SECTIONS[4]} open={!!open.shelf} onToggle={()=>toggleSection('shelf')}>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Manufactured Date</label>
                <input className="form-input" type="date" value={form.mfgDate} onChange={set('mfgDate')} />
              </div>
              <div className="form-group">
                <label className="form-label">Expiry / Best Before</label>
                <input className="form-input" type="date" value={form.expiryDate} onChange={set('expiryDate')} />
              </div>
            </div>
          </SectionPanel>

          {/* 6. Pricing */}
          <SectionPanel section={SECTIONS[5]} open={!!open.pricing} onToggle={()=>toggleSection('pricing')}>
            <div className="grid-3">
              <div className="form-group">
                <label className="form-label">MRP <span className="req">*</span></label>
                <div className="input-prefix-wrap">
                  <span className="input-prefix">₹</span>
                  <input className="form-input" type="number" placeholder="0.00" value={form.mrp} onChange={set('mrp')} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Selling Price</label>
                <div className="input-prefix-wrap">
                  <span className="input-prefix">₹</span>
                  <input className="form-input" type="number" placeholder="0.00" value={form.sellingPrice} onChange={set('sellingPrice')} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Offer / Scheme</label>
                <input className="form-input" placeholder="e.g. Buy 2 Get 1 Free" value={form.offer} onChange={set('offer')} />
              </div>
            </div>
            {form.mrp && form.sellingPrice && Number(form.sellingPrice) < Number(form.mrp) && (
              <div style={{ marginTop:10, background:'var(--success-bg)', border:'1px solid var(--success-border)', borderRadius:8, padding:'8px 12px', fontSize:12.5, color:'var(--success)', display:'flex', gap:7, alignItems:'center' }}>
                ✓ Discount: {Math.round((1 - form.sellingPrice/form.mrp)*100)}% off MRP
              </div>
            )}
          </SectionPanel>

          {/* 7. Compliance */}
          <SectionPanel section={SECTIONS[6]} open={!!open.compliance} onToggle={()=>toggleSection('compliance')}>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">FSSAI License No.</label>
                <input className="form-input" placeholder="e.g. 10013022000627" value={form.fssai} onChange={set('fssai')} />
              </div>
              <div className="form-group">
                <label className="form-label">HSN Code</label>
                <input className="form-input" placeholder="e.g. 1902" value={form.hsnCode} onChange={set('hsnCode')} />
              </div>
            </div>
          </SectionPanel>

          {/* 8. Ingredients */}
          <SectionPanel section={SECTIONS[7]} open={!!open.ingredients} onToggle={()=>toggleSection('ingredients')}>
            <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
              <div className="form-group">
                <label className="form-label">Ingredients</label>
                <textarea className="form-textarea" rows={3} placeholder="List all ingredients separated by commas…" value={form.ingredients} onChange={set('ingredients')} />
              </div>
              <div className="form-group">
                <label className="form-label">Nutrition Facts</label>
                <textarea className="form-textarea" rows={3} placeholder="Per 100g: Energy 350kcal, Protein 8g, Fat 12g…" value={form.nutrition} onChange={set('nutrition')} />
              </div>
            </div>
          </SectionPanel>

          {/* 9. Mfg */}
          <SectionPanel section={SECTIONS[8]} open={!!open.mfg} onToggle={()=>toggleSection('mfg')}>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Manufactured By</label>
                <input className="form-input" placeholder="Manufacturer name & address" value={form.mfgBy} onChange={set('mfgBy')} />
              </div>
              <div className="form-group">
                <label className="form-label">Marketed By</label>
                <input className="form-input" placeholder="Marketer name & address" value={form.marketedBy} onChange={set('marketedBy')} />
              </div>
            </div>
          </SectionPanel>

          {/* 10. Logistics */}
          <SectionPanel section={SECTIONS[9]} open={!!open.logistics} onToggle={()=>toggleSection('logistics')}>
            <div className="grid-3">
              <div className="form-group">
                <label className="form-label">Returnable</label>
                <select className="form-select" value={form.returnable} onChange={set('returnable')}>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Cancellable</label>
                <select className="form-select" value={form.cancellable} onChange={set('cancellable')}>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Delivery Time</label>
                <input className="form-input" placeholder="e.g. 2–5 business days" value={form.deliveryTime} onChange={set('deliveryTime')} />
              </div>
            </div>
          </SectionPanel>

          {/* 11. Seller */}
          <SectionPanel section={SECTIONS[10]} open={!!open.seller} onToggle={()=>toggleSection('seller')}>
            <div className="grid-2" style={{ marginBottom:14 }}>
              <div className="form-group">
                <label className="form-label">Unit of Measurement</label>
                <select className="form-select" value={form.uom} onChange={set('uom')}>
                  <option value="">Select UOM</option>
                  {['Piece','Gram','Kilogram','Litre','Millilitre','Pack','Box','Carton'].map(u=><option key={u}>{u}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">UPC / Barcode</label>
                <input className="form-input" placeholder="e.g. 8901058851453" value={form.upc} onChange={set('upc')} />
              </div>
              <div className="form-group">
                <label className="form-label">Weight (grams)</label>
                <input className="form-input" type="number" placeholder="e.g. 70" value={form.weight} onChange={set('weight')} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Keywords / Tags</label>
              <div className="tag-list" onClick={e=>e.currentTarget.querySelector('input')?.focus()}>
                {tags.map(t => (
                  <span key={t} className="tag">
                    {t}
                    <button className="tag-remove" onClick={()=>setTags(ts=>ts.filter(x=>x!==t))}>×</button>
                  </span>
                ))}
                <input className="tag-input-field" placeholder={tags.length?'':'Add keyword, press Enter'}
                  value={tagInput} onChange={e=>setTagInput(e.target.value)} onKeyDown={addTag} />
              </div>
              <span className="form-hint">Press Enter or comma to add a tag</span>
            </div>
          </SectionPanel>

          {/* 12. Custom */}
          <SectionPanel section={SECTIONS[11]} open={!!open.custom} onToggle={()=>toggleSection('custom')}>
            <div style={{ textAlign:'center', padding:'24px 0' }}>
              <div style={{ fontSize:28, marginBottom:10, opacity:0.4 }}>📌</div>
              <div style={{ fontSize:13.5, fontWeight:600, color:'var(--gray-700)', marginBottom:6 }}>No custom fields yet</div>
              <div style={{ fontSize:12.5, color:'var(--gray-500)', marginBottom:16 }}>Add custom attributes specific to your product category.</div>
              <button className="btn btn-secondary btn-sm">+ Add Custom Field</button>
            </div>
          </SectionPanel>
        </div>

        {/* ── Right sidebar ── */}
        <div style={{ display:'flex', flexDirection:'column', gap:12, position:'sticky', top:24 }}>
          {/* Status card */}
          <div className="card">
            <div className="card-header" style={{ minHeight:44 }}>
              <span className="card-title" style={{ fontSize:12.5 }}>Status</span>
              <span className={`badge badge-dot ${form.status==='published'?'badge-success':'badge-warning'}`}>
                {form.status==='published'?'Published':'Draft'}
              </span>
            </div>
            <div className="card-body" style={{ padding:'14px' }}>
              <button className="btn btn-primary" onClick={publish}
                disabled={publishing || form.status==='published'} style={{ width:'100%', marginBottom:8, fontSize:13 }}>
                {publishing ? <><span className="spinner"/>Publishing…</> : form.status==='published'?'✓ In Master Catalog':'🚀 Publish to Catalog'}
              </button>
              <button className="btn btn-secondary" onClick={saveDraft} disabled={saving} style={{ width:'100%', fontSize:13 }}>
                {saving ? <><span className="spinner spinner-dark"/>Saving…</> : '💾 Save Draft'}
              </button>
            </div>
          </div>

          {/* Completeness */}
          <div className="card">
            <div className="card-header" style={{ minHeight:44 }}>
              <span className="card-title" style={{ fontSize:12.5 }}>Completeness</span>
              <span style={{ fontSize:14, fontWeight:800, color: pct>=80?'var(--success)':pct>=50?'var(--warning)':'var(--danger)' }}>{pct}%</span>
            </div>
            <div className="card-body" style={{ padding:'14px' }}>
              <div style={{ height:6, background:'var(--gray-100)', borderRadius:99, overflow:'hidden', marginBottom:14 }}>
                <div style={{ height:'100%', borderRadius:99, background: pct>=80?'var(--success)':pct>=50?'var(--warning)':'var(--danger)', width:`${pct}%`, transition:'width 0.4s ease' }}/>
              </div>
              {COMPLETENESS.map(c => (
                <div key={c.key} style={{ display:'flex', alignItems:'center', gap:8, marginBottom:8 }}>
                  <span style={{ fontSize:13, color: c.check(form)?'var(--success)':'var(--gray-300)', flexShrink:0 }}>{c.check(form)?'✓':'○'}</span>
                  <span style={{ fontSize:12, color: c.check(form)?'var(--gray-800)':'var(--gray-500)', fontWeight: c.check(form)?500:400 }}>{c.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick info */}
          {!isNew && existing && (
            <div className="card">
              <div className="card-header" style={{ minHeight:44 }}><span className="card-title" style={{ fontSize:12.5 }}>Quick Info</span></div>
              <div className="card-body" style={{ padding:'14px', display:'flex', flexDirection:'column', gap:10 }}>
                {[
                  ['SKU ID', existing.skuId],
                  ['Company', existing.company],
                  ['Updated', existing.updatedAt],
                ].map(([l,v])=>(
                  <div key={l} style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                    <span style={{ fontSize:11.5, color:'var(--gray-500)' }}>{l}</span>
                    <span style={{ fontSize:12, fontWeight:500, color:'var(--gray-800)', maxWidth:140, textAlign:'right', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
