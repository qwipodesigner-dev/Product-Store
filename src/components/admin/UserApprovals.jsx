import React, { useState } from 'react';
import { mockUsers } from '../../data/mockData';
import { useApp } from '../../context/AppContext';

const COMPANIES = ['Nestlé India','HUL','ITC Limited','Britannia','Dabur India'];
const PERMISSIONS = ['Read','View','Edit','Delete'];

export default function UserApprovals() {
  const { addToast } = useApp();
  const [users, setUsers] = useState(mockUsers);
  const [modal, setModal] = useState(null); // { type: 'approve'|'reject', user }
  const [selCompanies, setSelC] = useState([]);
  const [selPerms, setSelP]     = useState(['Read','View']);

  const pending   = users.filter(u => u.status === 'pending');
  const processed = users.filter(u => u.status === 'approved' || u.status === 'rejected');

  const approve = () => {
    setUsers(us => us.map(u => u.id === modal.user.id ? { ...u, status:'approved', companies:selCompanies, permissions:selPerms } : u));
    addToast(`${modal.user.name} approved successfully`, 'success');
    setModal(null); setSelC([]); setSelP(['Read','View']);
  };

  const reject = () => {
    setUsers(us => us.map(u => u.id === modal.user.id ? { ...u, status:'rejected' } : u));
    addToast(`${modal.user.name}'s request rejected`, 'info');
    setModal(null);
  };

  const toggleC = c => setSelC(s => s.includes(c) ? s.filter(x=>x!==c) : [...s,c]);
  const toggleP = p => setSelP(s => s.includes(p) ? s.filter(x=>x!==p) : [...s,p]);

  const avatarColor = name => ['#4F46E5','#16A34A','#D97706','#DC2626','#0891B2'][Math.abs((name||'').charCodeAt(0)) % 5];

  return (
    <div style={{ maxWidth:960, margin:'0 auto', display:'flex', flexDirection:'column', gap:20 }}>
      {/* Stats */}
      <div className="grid-3">
        {[
          { label:'Pending Review', value: pending.length,   icon:'⏳', color:'#D97706', bg:'#FFFBEB', border:'#FDE68A' },
          { label:'Approved',       value: users.filter(u=>u.status==='approved').length,  icon:'✅', color:'#16A34A', bg:'#F0FDF4', border:'#BBF7D0' },
          { label:'Rejected',       value: users.filter(u=>u.status==='rejected').length,  icon:'✕',  color:'#DC2626', bg:'#FEF2F2', border:'#FECACA' },
        ].map(s => (
          <div key={s.label} style={{ background:s.bg, border:`1px solid ${s.border}`, borderRadius:12, padding:'18px 20px', display:'flex', alignItems:'center', gap:14 }}>
            <div style={{ width:40, height:40, borderRadius:10, background:'white', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18, boxShadow:'0 1px 3px rgba(0,0,0,0.08)' }}>{s.icon}</div>
            <div>
              <div style={{ fontSize:24, fontWeight:800, color:s.color, lineHeight:1 }}>{s.value}</div>
              <div style={{ fontSize:12, color:s.color, fontWeight:500, marginTop:3, opacity:0.8 }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Pending requests */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">Pending Requests</span>
          {pending.length > 0 && <span className="badge badge-warning">{pending.length} awaiting</span>}
        </div>
        {pending.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🎉</div>
            <div className="empty-title">All caught up!</div>
            <div className="empty-desc">No pending approval requests at the moment.</div>
          </div>
        ) : (
          <div style={{ padding:'8px 0' }}>
            {pending.map((u, i) => (
              <div key={u.id} style={{ display:'flex', alignItems:'center', gap:14, padding:'14px 18px', borderBottom: i<pending.length-1?'1px solid var(--gray-100)':'none', flexWrap:'wrap', gap:12 }}>
                <div className="avatar av-lg" style={{ background:avatarColor(u.name) }}>{u.name[0]}</div>
                <div style={{ flex:1, minWidth:180 }}>
                  <div style={{ fontSize:14, fontWeight:600, color:'#18181B' }}>{u.name}</div>
                  <div style={{ fontSize:12.5, color:'var(--gray-500)', marginTop:2 }}>{u.email}</div>
                  <div style={{ fontSize:12, color:'var(--gray-400)', marginTop:2 }}>
                    🏢 {u.company} · 📌 {u.purpose} · {u.requestedAt}
                  </div>
                </div>
                <div style={{ display:'flex', gap:8, flexShrink:0 }}>
                  <button className="btn btn-danger btn-sm" onClick={()=>setModal({type:'reject',user:u})}>Reject</button>
                  <button className="btn btn-success btn-sm" onClick={()=>{ setModal({type:'approve',user:u}); setSelC([u.company]); }}>Approve →</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Processed */}
      {processed.length > 0 && (
        <div className="card">
          <div className="card-header"><span className="card-title">Processed Requests</span></div>
          <div className="table-wrapper">
            <table className="table">
              <thead><tr><th>User</th><th>Company</th><th>Purpose</th><th>Status</th><th>Requested</th></tr></thead>
              <tbody>
                {processed.map(u => (
                  <tr key={u.id}>
                    <td>
                      <div style={{ display:'flex', alignItems:'center', gap:9 }}>
                        <div className="avatar av-sm" style={{ background:avatarColor(u.name) }}>{u.name[0]}</div>
                        <div>
                          <div style={{ fontSize:13, fontWeight:500 }}>{u.name}</div>
                          <div style={{ fontSize:11, color:'var(--gray-500)' }}>{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ fontSize:12.5 }}>{u.company}</td>
                    <td style={{ fontSize:12.5, color:'var(--gray-600)' }}>{u.purpose}</td>
                    <td>
                      <span className={`badge badge-dot ${u.status==='approved'?'badge-success':'badge-danger'}`}>
                        {u.status==='approved'?'Approved':'Rejected'}
                      </span>
                    </td>
                    <td style={{ fontSize:12, color:'var(--gray-500)' }}>{u.requestedAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Approve modal */}
      {modal?.type === 'approve' && (
        <div className="modal-overlay" onClick={()=>setModal(null)}>
          <div className="modal modal-lg" onClick={e=>e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="modal-title">Approve Access</div>
                <div style={{ fontSize:12.5, color:'var(--gray-500)', marginTop:3 }}>Configure access for {modal.user.name}</div>
              </div>
              <button className="btn btn-ghost btn-icon" onClick={()=>setModal(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div style={{ background:'var(--gray-50)', borderRadius:10, padding:'12px 14px', display:'flex', alignItems:'center', gap:12 }}>
                <div className="avatar av-lg" style={{ background:avatarColor(modal.user.name) }}>{modal.user.name[0]}</div>
                <div>
                  <div style={{ fontSize:14, fontWeight:600, color:'#18181B' }}>{modal.user.name}</div>
                  <div style={{ fontSize:12.5, color:'var(--gray-500)' }}>{modal.user.email} · {modal.user.company}</div>
                </div>
              </div>

              <div>
                <label className="form-label" style={{ marginBottom:10, display:'block' }}>Company Access (multi-select)</label>
                <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                  {COMPANIES.map(c => (
                    <label key={c} className="checkbox-label">
                      <input type="checkbox" checked={selCompanies.includes(c)} onChange={()=>toggleC(c)} />
                      {c}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="form-label" style={{ marginBottom:10, display:'block' }}>Permissions</label>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
                  {PERMISSIONS.map(p => (
                    <label key={p} className="checkbox-label" style={{ padding:'9px 12px', background:selPerms.includes(p)?'var(--brand-light)':'var(--gray-50)', borderRadius:8, border:`1px solid ${selPerms.includes(p)?'#C7D2FE':'var(--border)'}`, transition:'all 0.12s' }}>
                      <input type="checkbox" checked={selPerms.includes(p)} onChange={()=>toggleP(p)} />
                      <span style={{ fontWeight:500 }}>{p}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={()=>setModal(null)}>Cancel</button>
              <button className="btn btn-success" onClick={approve} disabled={selCompanies.length===0}>
                ✓ Grant Access
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reject modal */}
      {modal?.type === 'reject' && (
        <div className="modal-overlay" onClick={()=>setModal(null)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Reject Request</div>
              <button className="btn btn-ghost btn-icon" onClick={()=>setModal(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div style={{ fontSize:13.5, color:'var(--gray-700)', lineHeight:1.6 }}>
                Are you sure you want to reject <strong>{modal.user.name}</strong>'s access request? They will be notified by email.
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={()=>setModal(null)}>Cancel</button>
              <button className="btn btn-danger" onClick={reject}>Reject Request</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
