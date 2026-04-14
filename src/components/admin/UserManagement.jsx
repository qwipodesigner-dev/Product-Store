import React, { useState } from 'react';
import { mockUsers } from '../../data/mockData';
import { useApp } from '../../context/AppContext';

const COMPANIES   = ['Nestlé India','HUL','ITC Limited','Britannia','Dabur India'];
const PERMISSIONS = ['Read','View','Edit','Delete'];
const PERM_COLORS = { Read:'#0891B2', View:'#16A34A', Edit:'#D97706', Delete:'#DC2626' };

export default function UserManagement() {
  const { addToast } = useApp();
  const [users, setUsers] = useState(mockUsers.filter(u=>u.status==='approved' || u.role==='admin' || u.role==='user'));
  const [search, setSearch] = useState('');
  const [modal, setModal]   = useState(null);
  const [editPerms, setEditPerms] = useState([]);
  const [editCompanies, setEditCompanies] = useState([]);

  const filtered = users.filter(u =>
    `${u.name} ${u.email} ${u.company}`.toLowerCase().includes(search.toLowerCase())
  );

  const openEdit = u => { setModal(u); setEditPerms(u.permissions||[]); setEditCompanies(u.companies||[u.company]); };

  const save = () => {
    setUsers(us => us.map(u => u.id===modal.id ? { ...u, permissions:editPerms, companies:editCompanies } : u));
    addToast('User permissions updated', 'success');
    setModal(null);
  };

  const toggleActive = id => {
    setUsers(us => us.map(u => u.id===id ? { ...u, active:!u.active } : u));
    addToast('User status updated', 'info');
  };

  const avatarColor = name => ['#4F46E5','#16A34A','#D97706','#DC2626','#0891B2'][Math.abs((name||'').charCodeAt(0)) % 5];

  return (
    <div style={{ maxWidth:1100, margin:'0 auto', display:'flex', flexDirection:'column', gap:16 }}>
      {/* Stats */}
      <div className="grid-4">
        {[
          { label:'Total Users', value:users.length, icon:'👥', color:'#4F46E5', bg:'#EEF2FF' },
          { label:'Active',      value:users.filter(u=>u.active!==false).length, icon:'✅', color:'#16A34A', bg:'#F0FDF4' },
          { label:'Admins',      value:users.filter(u=>u.role==='admin').length, icon:'🔑', color:'#D97706', bg:'#FFFBEB' },
          { label:'Companies',   value:5, icon:'🏢', color:'#0891B2', bg:'#F0F9FF' },
        ].map(s => (
          <div key={s.label} className="card" style={{ padding:'16px 18px', display:'flex', alignItems:'center', gap:12 }}>
            <div style={{ width:36, height:36, borderRadius:10, background:s.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:16 }}>{s.icon}</div>
            <div>
              <div style={{ fontSize:22, fontWeight:800, color:s.color, lineHeight:1 }}>{s.value}</div>
              <div style={{ fontSize:11.5, color:'var(--gray-500)', marginTop:2 }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Table card */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">All Users</span>
          <div style={{ display:'flex', gap:8, alignItems:'center' }}>
            <div className="search-wrap" style={{ width:220 }}>
              <span className="search-icon">🔍</span>
              <input className="form-input" placeholder="Search users…" value={search} onChange={e=>setSearch(e.target.value)} style={{ height:34, fontSize:12.5 }} />
            </div>
            <button className="btn btn-primary btn-sm">+ Invite User</button>
          </div>
        </div>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr><th>User</th><th>Company</th><th>Role</th><th>Permissions</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map(u => (
                <tr key={u.id}>
                  <td>
                    <div style={{ display:'flex', alignItems:'center', gap:9 }}>
                      <div className="avatar av-md" style={{ background:avatarColor(u.name) }}>{u.name[0]}</div>
                      <div>
                        <div style={{ fontSize:13, fontWeight:600, color:'#18181B' }}>{u.name}</div>
                        <div style={{ fontSize:11.5, color:'var(--gray-500)' }}>{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontSize:12.5 }}>{u.company}</td>
                  <td>
                    <span className={`badge ${u.role==='admin'?'badge-primary':'badge-secondary'}`}>
                      {u.role==='admin'?'Admin':'User'}
                    </span>
                  </td>
                  <td>
                    <div style={{ display:'flex', flexWrap:'wrap', gap:4 }}>
                      {(u.permissions||['Read']).map(p => (
                        <span key={p} style={{ fontSize:10, fontWeight:600, padding:'1px 6px', borderRadius:99, background:`${PERM_COLORS[p]}15`, color:PERM_COLORS[p], border:`1px solid ${PERM_COLORS[p]}30` }}>{p}</span>
                      ))}
                    </div>
                  </td>
                  <td>
                    <label className="toggle-switch">
                      <input type="checkbox" checked={u.active!==false} onChange={()=>toggleActive(u.id)} />
                      <span className="toggle-slider"/>
                    </label>
                  </td>
                  <td>
                    <button className="btn btn-ghost btn-sm" onClick={()=>openEdit(u)}>Edit →</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit modal */}
      {modal && (
        <div className="modal-overlay" onClick={()=>setModal(null)}>
          <div className="modal modal-lg" onClick={e=>e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Edit User · {modal.name}</div>
              <button className="btn btn-ghost btn-icon" onClick={()=>setModal(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div style={{ background:'var(--gray-50)', borderRadius:10, padding:'12px 14px', display:'flex', alignItems:'center', gap:12 }}>
                <div className="avatar av-lg" style={{ background:avatarColor(modal.name) }}>{modal.name[0]}</div>
                <div>
                  <div style={{ fontWeight:600, fontSize:14 }}>{modal.name}</div>
                  <div style={{ fontSize:12.5, color:'var(--gray-500)' }}>{modal.email}</div>
                </div>
              </div>

              <div>
                <label className="form-label" style={{ marginBottom:10, display:'block' }}>Company Access</label>
                <div style={{ display:'flex', flexDirection:'column', gap:7 }}>
                  {COMPANIES.map(c => (
                    <label key={c} className="checkbox-label">
                      <input type="checkbox" checked={editCompanies.includes(c)} onChange={()=>setEditCompanies(s=>s.includes(c)?s.filter(x=>x!==c):[...s,c])} />
                      {c}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="form-label" style={{ marginBottom:10, display:'block' }}>Permissions</label>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:7 }}>
                  {PERMISSIONS.map(p => (
                    <label key={p} className="checkbox-label" style={{ padding:'9px 12px', background:editPerms.includes(p)?'var(--brand-light)':'var(--gray-50)', borderRadius:8, border:`1px solid ${editPerms.includes(p)?'#C7D2FE':'var(--border)'}`, transition:'all 0.12s' }}>
                      <input type="checkbox" checked={editPerms.includes(p)} onChange={()=>setEditPerms(s=>s.includes(p)?s.filter(x=>x!==p):[...s,p])} />
                      <span style={{ fontWeight:500 }}>{p}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={()=>setModal(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={save}>Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
