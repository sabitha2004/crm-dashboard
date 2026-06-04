import { useState } from 'react'
import { ADMIN_MESSAGES } from '../context/CRMContext'

export default function SendNotificationModal({ call, onClose, onSend }) {
  const [selected, setSelected] = useState(ADMIN_MESSAGES[0])
  const [useCustom, setUseCustom] = useState(false)
  const [custom, setCustom] = useState('')

  const handleSend = () => {
    const msg = useCustom ? custom.trim() : selected
    if (!msg) return
    onSend(call.id, msg)
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-title">
            <i className="bi bi-send text-primary" />
            Send Notification to Shop Owner
          </span>
          <button className="icon-btn" onClick={onClose}><i className="bi bi-x-lg" /></button>
        </div>

        <div className="modal-body">
          {/* Missed call alert */}
          <div style={{ background:'var(--danger-light)', border:'1px solid #fca5a5', borderRadius:8, padding:'12px 14px', marginBottom:16 }}>
            <div style={{ fontSize:11, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.5px', color:'var(--danger)', marginBottom:6 }}>
              <i className="bi bi-telephone-x me-1" /> Missed Call Alert
            </div>
            <div className="info-row" style={{ marginBottom:4 }}>
              <i className="bi bi-person-fill" /><strong>Customer:</strong> {call.customerName}
            </div>
            <div className="info-row">
              <i className="bi bi-telephone-fill" /><strong>Phone:</strong> {call.customerPhone}
            </div>
          </div>

          <div className="form-field">
            <label className="form-label">Select Message</label>
            {ADMIN_MESSAGES.map((msg, i) => (
              <button
                key={i}
                className={`preset-option ${!useCustom && selected === msg ? 'selected-primary' : ''}`}
                onClick={() => { setSelected(msg); setUseCustom(false) }}
              >
                {!useCustom && selected === msg && <i className="bi bi-check-circle-fill me-2" />}
                {msg}
              </button>
            ))}
          </div>

          <div className="form-field">
            <label className="form-label" style={{ display:'flex', alignItems:'center', gap:6, cursor:'pointer' }}>
              <input type="checkbox" checked={useCustom} onChange={e => setUseCustom(e.target.checked)} />
              Write custom message
            </label>
            {useCustom && (
              <textarea className="form-control-crm" rows={3} placeholder="Type your message..." value={custom} onChange={e => setCustom(e.target.value)} />
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-outline-crm" onClick={onClose}>Cancel</button>
          <button className="btn-primary-crm" onClick={handleSend}>
            <i className="bi bi-send-fill" /> Send Notification
          </button>
        </div>
      </div>
    </div>
  )
}
