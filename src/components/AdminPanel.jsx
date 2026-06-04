import { useState } from 'react'
import { useCRM } from '../context/CRMContext'
import SendNotificationModal from './SendNotificationModal'
import SimulateCallModal from './SimulateCallModal'

function fmtTime(iso) {
  if (!iso) return '-'
  const d = new Date(iso)
  return d.toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' }) + ', ' +
         d.toLocaleDateString('en-IN', { day:'2-digit', month:'short' })
}

export default function AdminPanel({ activePage }) {
  const { calls, stats, sendAdminNotification, simulateMissedCall } = useCRM()
  const [selectedCall, setSelectedCall] = useState(null)
  const [showSimulate, setShowSimulate] = useState(false)

  const missedCalls = calls.filter(c => c.status === 'missed')

  /* ── Dashboard ── */
  if (activePage === 'admin-dashboard') return (
    <div>
      <div className="stats-grid">
        {[
          { label:'Total Calls',    val:stats.total,    icon:'bi-telephone-inbound', bg:'var(--primary-light)',  clr:'var(--primary)' },
          { label:'Missed Calls',   val:stats.missed,   icon:'bi-telephone-x',       bg:'var(--danger-light)',   clr:'var(--danger)' },
          { label:'Responded',      val:stats.responded,icon:'bi-telephone-check',   bg:'var(--success-light)',  clr:'var(--success)' },
          { label:'Pending Notify', val:stats.pending,  icon:'bi-clock-history',     bg:'var(--warning-light)',  clr:'var(--warning)' },
        ].map(s => (
          <div className="stat-card" key={s.label}>
            <div className="stat-icon" style={{ background:s.bg }}><i className={`bi ${s.icon}`} style={{ color:s.clr }} /></div>
            <div className="stat-value">{s.val}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="card-crm">
        <div className="card-crm-header">
          <span className="card-crm-title"><i className="bi bi-activity" />Recent Call Activity</span>
          <button className="btn-primary-crm" onClick={() => setShowSimulate(true)}>
            <i className="bi bi-plus-circle" /> Simulate Call
          </button>
        </div>
        <div style={{ overflowX:'auto' }}>
          <table className="call-table">
            <thead><tr><th>Customer</th><th>Phone</th><th>Time</th><th>Status</th><th>Notified</th><th>Action</th></tr></thead>
            <tbody>
              {calls.map(c => (
                <tr key={c.id}>
                  <td>
                    <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                      <div className="avatar" style={{ background:c.avatar, width:30, height:30, fontSize:11 }}>{c.initials}</div>
                      <span style={{ fontWeight:600 }}>{c.customerName}</span>
                    </div>
                  </td>
                  <td style={{ fontFamily:'DM Mono,monospace', fontSize:12.5 }}>{c.customerPhone}</td>
                  <td style={{ color:'var(--gray-500)', fontSize:12.5 }}>{fmtTime(c.callTime)}</td>
                  <td>
                    {c.status === 'missed'
                      ? <span className="status-badge badge-missed"><i className="bi bi-telephone-x-fill" />Not Answered</span>
                      : <span className="status-badge badge-responded"><i className="bi bi-check-circle-fill" />Responded</span>}
                  </td>
                  <td>
                    {c.ownerNotified
                      ? <span className="status-badge badge-responded"><i className="bi bi-check2" />Sent</span>
                      : <span className="status-badge badge-pending"><i className="bi bi-clock" />Pending</span>}
                  </td>
                  <td>
                    {c.status === 'missed' && !c.ownerNotified
                      ? <button className="btn-danger-crm" onClick={() => setSelectedCall(c)}><i className="bi bi-send" /> Notify</button>
                      : c.status === 'missed'
                        ? <span style={{ fontSize:12, color:'var(--gray-400)' }}>Already notified</span>
                        : <span style={{ fontSize:12, color:'var(--success)' }}><i className="bi bi-check2-all me-1" />Resolved</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedCall && <SendNotificationModal call={selectedCall} onClose={() => setSelectedCall(null)} onSend={sendAdminNotification} />}
      {showSimulate && <SimulateCallModal onClose={() => setShowSimulate(false)} onSimulate={simulateMissedCall} />}
    </div>
  )

  /* ── Call Logs ── */
  if (activePage === 'admin-calls') return (
    <div>
      <div className="section-header">
        <div className="section-title"><i className="bi bi-telephone-inbound" />All Call Logs</div>
        <button className="btn-primary-crm" onClick={() => setShowSimulate(true)}>
          <i className="bi bi-plus-circle" /> Simulate Call
        </button>
      </div>

      {missedCalls.length > 0 && (
        <div style={{ background:'var(--danger-light)', border:'1px solid #fca5a5', borderRadius:10, padding:'14px 18px', marginBottom:16, display:'flex', alignItems:'center', gap:12 }}>
          <div style={{ width:40, height:40, background:'var(--danger)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
            <i className="bi bi-telephone-x-fill" style={{ color:'#fff', fontSize:18 }} />
          </div>
          <div>
            <div style={{ fontWeight:700, color:'var(--danger)', fontSize:14 }}>Shop Keeper did not answer the customer's call</div>
            <div style={{ fontSize:12.5, color:'var(--gray-600)', marginTop:2 }}>{missedCalls.length} missed call(s) require your attention.</div>
          </div>
        </div>
      )}

      {calls.map(c => (
        <div key={c.id} className={`notif-card ${c.status==='missed' && !c.ownerNotified ? 'urgent' : c.status==='responded' ? 'success-notif' : 'unread'}`}>
          <div className="notif-header">
            <div className="notif-avatar" style={{ background:c.avatar }}>{c.initials}</div>
            <div className="notif-content">
              <div className="notif-title">{c.customerName}</div>
              <div className="notif-sub" style={{ fontFamily:'DM Mono,monospace', fontSize:12 }}>{c.customerPhone}</div>
              <div style={{ display:'flex', gap:8, marginTop:6, flexWrap:'wrap' }}>
                {c.status==='missed'
                  ? <span className="status-badge badge-missed"><i className="bi bi-telephone-x-fill" />Not Answered</span>
                  : <span className="status-badge badge-responded"><i className="bi bi-check-circle-fill" />Responded</span>}
                {c.ownerNotified
                  ? <span className="status-badge badge-responded"><i className="bi bi-bell-fill" />Owner Notified</span>
                  : <span className="status-badge badge-pending"><i className="bi bi-bell" />Not Notified</span>}
              </div>
              {c.adminMessage && <div className="notif-message"><i className="bi bi-chat-left-text me-2" style={{ color:'var(--primary)' }} />{c.adminMessage}</div>}
              {c.responseMessage && (
                <div className="notif-message" style={{ background:'var(--success-light)', borderColor:'#a7f3d0', marginTop:6 }}>
                  <i className="bi bi-check2-circle me-2" style={{ color:'var(--success)' }} /><strong>Response:</strong> {c.responseMessage}
                </div>
              )}
            </div>
            <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:8 }}>
              <span className="notif-time">{fmtTime(c.callTime)}</span>
              {c.status==='missed' && !c.ownerNotified && (
                <button className="btn-danger-crm" onClick={() => setSelectedCall(c)}><i className="bi bi-send" /> Notify Owner</button>
              )}
            </div>
          </div>
        </div>
      ))}

      {selectedCall && <SendNotificationModal call={selectedCall} onClose={() => setSelectedCall(null)} onSend={sendAdminNotification} />}
      {showSimulate && <SimulateCallModal onClose={() => setShowSimulate(false)} onSimulate={simulateMissedCall} />}
    </div>
  )

  /* ── Notifications ── */
  if (activePage === 'admin-notifications') {
    const notified = calls.filter(c => c.adminNotified)
    return (
      <div>
        <div className="section-title" style={{ marginBottom:14 }}><i className="bi bi-bell-fill" />Notification Center</div>
        {notified.length === 0
          ? <div style={{ textAlign:'center', padding:40, color:'var(--gray-400)' }}><i className="bi bi-bell-slash" style={{ fontSize:40 }} /><div style={{ marginTop:12 }}>No notifications sent yet</div></div>
          : notified.map(c => (
            <div key={c.id} className={`notif-card ${c.status==='responded' ? 'success-notif' : 'unread'}`}>
              <div className="notif-header">
                <div className="notif-avatar" style={{ background:c.avatar }}>{c.initials}</div>
                <div className="notif-content">
                  <div className="notif-title">Notification for: {c.customerName}</div>
                  <div className="notif-sub">{c.customerPhone}</div>
                  <div className="notif-message" style={{ marginTop:8 }}><i className="bi bi-arrow-right me-1" />{c.adminMessage}</div>
                </div>
                <span className="notif-time">{fmtTime(c.callTime)}</span>
              </div>
            </div>
          ))}
      </div>
    )
  }

  /* ── Customers ── */
  if (activePage === 'admin-customers') {
    const unique = calls.reduce((acc, c) => acc.find(x => x.customerPhone === c.customerPhone) ? acc : [...acc, c], [])
    return (
      <div>
        <div className="section-title" style={{ marginBottom:14 }}><i className="bi bi-people-fill" />Customer Directory</div>
        <div className="card-crm">
          <div style={{ overflowX:'auto' }}>
            <table className="call-table">
              <thead><tr><th>Customer</th><th>Phone</th><th>Last Call</th><th>Status</th></tr></thead>
              <tbody>
                {unique.map(c => (
                  <tr key={c.id}>
                    <td>
                      <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                        <div className="avatar" style={{ background:c.avatar, width:30, height:30, fontSize:11 }}>{c.initials}</div>
                        <span style={{ fontWeight:600 }}>{c.customerName}</span>
                      </div>
                    </td>
                    <td style={{ fontFamily:'DM Mono,monospace', fontSize:12.5 }}>{c.customerPhone}</td>
                    <td style={{ fontSize:12.5, color:'var(--gray-500)' }}>{fmtTime(c.callTime)}</td>
                    <td>{c.status==='missed' ? <span className="status-badge badge-missed">Missed</span> : <span className="status-badge badge-responded">Resolved</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    )
  }

  return null
}
