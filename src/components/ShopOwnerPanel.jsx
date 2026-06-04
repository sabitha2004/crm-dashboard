import { useState } from 'react'
import { useCRM } from '../context/CRMContext'
import RespondModal from './RespondModal'

function fmtTime(iso) {
  if (!iso) return '-'
  const d = new Date(iso)
  return d.toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' }) + ', ' +
         d.toLocaleDateString('en-IN', { day:'2-digit', month:'short' })
}

export default function ShopOwnerPanel({ activePage }) {
  const { calls, markResponded } = useCRM()
  const [selectedCall, setSelectedCall] = useState(null)

  const notified   = calls.filter(c => c.ownerNotified)
  const pending    = calls.filter(c => c.status==='missed' && c.ownerNotified)
  const responded  = calls.filter(c => c.status==='responded')

  /* ── Dashboard ── */
  if (activePage === 'owner-dashboard') return (
    <div>
      <div className="stats-grid">
        {[
          { label:'Notifications',  val:notified.length,  icon:'bi-bell-fill',       bg:'var(--warning-light)', clr:'var(--warning)' },
          { label:'Pending Callbacks', val:pending.length, icon:'bi-telephone-x',    bg:'var(--danger-light)',  clr:'var(--danger)' },
          { label:'Resolved Calls', val:responded.length, icon:'bi-check-circle',    bg:'var(--success-light)', clr:'var(--success)' },
        ].map(s => (
          <div className="stat-card" key={s.label}>
            <div className="stat-icon" style={{ background:s.bg }}><i className={`bi ${s.icon}`} style={{ color:s.clr }} /></div>
            <div className="stat-value">{s.val}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {pending.length > 0 && (
        <div style={{ background:'var(--warning-light)', border:'1px solid #fde68a', borderRadius:10, padding:'14px 18px', marginBottom:20, display:'flex', alignItems:'center', gap:12 }}>
          <i className="bi bi-exclamation-triangle-fill" style={{ color:'var(--warning)', fontSize:24 }} />
          <div>
            <div style={{ fontWeight:700, color:'var(--warning)', fontSize:14 }}>You have {pending.length} pending follow-up(s)</div>
            <div style={{ fontSize:12.5, color:'var(--gray-600)', marginTop:2 }}>Customers are waiting for your callback.</div>
          </div>
        </div>
      )}

      <div className="section-title" style={{ marginBottom:12 }}><i className="bi bi-bell" />Recent Alerts from Admin</div>
      {notified.length === 0 && (
        <div style={{ textAlign:'center', padding:40, color:'var(--gray-400)' }}>
          <i className="bi bi-bell-slash" style={{ fontSize:40 }} /><div style={{ marginTop:12 }}>No alerts yet</div>
        </div>
      )}
      {notified.slice(0,5).map(c => (
        <div key={c.id} className={`notif-card ${c.status==='responded' ? 'success-notif' : 'urgent'}`}>
          <div className="notif-header">
            <div className="notif-avatar" style={{ background:c.avatar }}>{c.initials}</div>
            <div className="notif-content">
              <div className="notif-title">{c.customerName}</div>
              <div className="notif-sub" style={{ fontFamily:'DM Mono,monospace', fontSize:12 }}>{c.customerPhone}</div>
              {c.ownerMessages.map((msg, i) => (
                <div key={i} className="notif-message" style={{ marginTop:6 }}>
                  <i className="bi bi-chat-dots me-2" style={{ color:'var(--primary)' }} />{msg}
                </div>
              ))}
              {c.status==='responded' && c.responseMessage && (
                <div className="notif-message" style={{ background:'var(--success-light)', borderColor:'#a7f3d0', marginTop:6 }}>
                  <i className="bi bi-check2-circle me-2" style={{ color:'var(--success)' }} /><strong>Resolved:</strong> {c.responseMessage}
                </div>
              )}
            </div>
            <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:8 }}>
              <span className="notif-time">{fmtTime(c.callTime)}</span>
              {c.status==='missed'
                ? <button className="btn-success-crm" onClick={() => setSelectedCall(c)}><i className="bi bi-reply" /> Respond</button>
                : <span className="status-badge badge-responded"><i className="bi bi-check2-all" />Done</span>}
            </div>
          </div>
        </div>
      ))}
      {selectedCall && <RespondModal call={selectedCall} onClose={() => setSelectedCall(null)} onRespond={markResponded} />}
    </div>
  )

  /* ── Alerts ── */
  if (activePage === 'owner-alerts') return (
    <div>
      <div className="section-title" style={{ marginBottom:14 }}><i className="bi bi-bell-fill" />All Alerts</div>
      {notified.length === 0 && (
        <div style={{ textAlign:'center', padding:40, color:'var(--gray-400)' }}>
          <i className="bi bi-bell-slash" style={{ fontSize:40 }} /><div style={{ marginTop:12 }}>No alerts received</div>
        </div>
      )}
      {notified.map(c => (
        <div key={c.id} className={`notif-card ${c.status==='responded' ? 'success-notif' : 'urgent'}`}>
          <div className="notif-header">
            <div className="notif-avatar" style={{ background:c.avatar }}>{c.initials}</div>
            <div className="notif-content">
              <div className="notif-title">{c.status==='missed' ? 'Customer called but you did not answer' : 'Call Resolved'}</div>
              <div style={{ display:'flex', gap:8, marginTop:4, flexWrap:'wrap' }}>
                <div className="info-row" style={{ margin:0, padding:'4px 8px', fontSize:12 }}>
                  <i className="bi bi-person" /><strong>Name:</strong> {c.customerName}
                </div>
                <div className="info-row" style={{ margin:0, padding:'4px 8px', fontSize:12 }}>
                  <i className="bi bi-telephone" /><strong>Phone:</strong> {c.customerPhone}
                </div>
              </div>
              {c.ownerMessages.map((msg, i) => (
                <div key={i} className="notif-message" style={{ marginTop:6 }}>
                  <i className="bi bi-arrow-right me-1" />{msg}
                </div>
              ))}
              {c.status==='responded' && c.responseMessage && (
                <div className="notif-message" style={{ background:'var(--success-light)', borderColor:'#a7f3d0', marginTop:6 }}>
                  <i className="bi bi-check2-circle me-2" style={{ color:'var(--success)' }} />{c.responseMessage}
                </div>
              )}
            </div>
            <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:8 }}>
              <span className="notif-time">{fmtTime(c.callTime)}</span>
              {c.status==='missed'
                ? <><span className="status-badge badge-missed">Pending</span>
                    <button className="btn-success-crm" style={{ fontSize:12, padding:'5px 10px' }} onClick={() => setSelectedCall(c)}>
                      <i className="bi bi-reply" /> Respond
                    </button></>
                : <span className="status-badge badge-responded">Responded</span>}
            </div>
          </div>
        </div>
      ))}
      {selectedCall && <RespondModal call={selectedCall} onClose={() => setSelectedCall(null)} onRespond={markResponded} />}
    </div>
  )

  /* ── Follow Up ── */
  if (activePage === 'owner-followup') return (
    <div>
      <div className="section-title" style={{ marginBottom:14 }}><i className="bi bi-reply-fill" />Follow Up Center</div>

      {pending.length > 0 && (
        <>
          <div style={{ fontSize:12, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.5px', color:'var(--danger)', marginBottom:10 }}>
            <i className="bi bi-clock-history me-1" /> Pending ({pending.length})
          </div>
          {pending.map(c => (
            <div key={c.id} className="notif-card urgent">
              <div className="notif-header">
                <div className="notif-avatar" style={{ background:c.avatar }}>{c.initials}</div>
                <div className="notif-content">
                  <div className="notif-title">{c.customerName}</div>
                  <div className="notif-sub" style={{ fontFamily:'DM Mono,monospace', fontSize:12 }}>{c.customerPhone}</div>
                  <div className="notif-message" style={{ marginTop:8 }}>
                    <i className="bi bi-exclamation-circle me-1" style={{ color:'var(--danger)' }} />Customer is waiting for your response
                  </div>
                </div>
                <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:8 }}>
                  <span className="notif-time">{fmtTime(c.callTime)}</span>
                  <button className="btn-success-crm" onClick={() => setSelectedCall(c)}>
                    <i className="bi bi-reply-fill" /> Mark Responded
                  </button>
                </div>
              </div>
            </div>
          ))}
        </>
      )}

      {responded.length > 0 && (
        <>
          <div style={{ fontSize:12, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.5px', color:'var(--success)', margin:'16px 0 10px' }}>
            <i className="bi bi-check2-all me-1" /> Completed ({responded.length})
          </div>
          {responded.map(c => (
            <div key={c.id} className="notif-card success-notif">
              <div className="notif-header">
                <div className="notif-avatar" style={{ background:c.avatar }}>{c.initials}</div>
                <div className="notif-content">
                  <div className="notif-title">{c.customerName}</div>
                  <div className="notif-sub" style={{ fontFamily:'DM Mono,monospace', fontSize:12 }}>{c.customerPhone}</div>
                  <div className="notif-message" style={{ background:'var(--success-light)', borderColor:'#a7f3d0', marginTop:8 }}>
                    <i className="bi bi-check2-circle me-2" style={{ color:'var(--success)' }} />{c.responseMessage}
                  </div>
                </div>
                <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:8 }}>
                  <span className="notif-time">{fmtTime(c.resolvedAt)}</span>
                  <span className="status-badge badge-responded"><i className="bi bi-check2-all" />Done</span>
                </div>
              </div>
            </div>
          ))}
        </>
      )}

      {pending.length === 0 && responded.length === 0 && (
        <div style={{ textAlign:'center', padding:40, color:'var(--gray-400)' }}>
          <i className="bi bi-inbox" style={{ fontSize:40 }} /><div style={{ marginTop:12 }}>No follow-ups needed</div>
        </div>
      )}

      {selectedCall && <RespondModal call={selectedCall} onClose={() => setSelectedCall(null)} onRespond={markResponded} />}
    </div>
  )

  return null
}
