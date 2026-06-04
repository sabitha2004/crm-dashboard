import { useState } from 'react'
import { RESPONSE_MESSAGES } from '../context/CRMContext'

export default function RespondModal({ call, onClose, onRespond }) {
  const [selected, setSelected] = useState(RESPONSE_MESSAGES[0])
  const [useCustom, setUseCustom] = useState(false)
  const [custom, setCustom] = useState('')

  const handleSend = () => {
    const msg = useCustom ? custom.trim() : selected
    if (!msg) return
    onRespond(call.id, msg)
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-title">
            <i className="bi bi-reply-fill" style={{ color:'var(--success)' }} />
            Mark as Responded
          </span>
          <button className="icon-btn" onClick={onClose}><i className="bi bi-x-lg" /></button>
        </div>

        <div className="modal-body">
          <div style={{ background:'var(--warning-light)', border:'1px solid #fde68a', borderRadius:8, padding:'12px 14px', marginBottom:16 }}>
            <div style={{ fontSize:11, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.5px', color:'var(--warning)', marginBottom:6 }}>
              <i className="bi bi-person-fill me-1" /> Customer Details
            </div>
            <div className="info-row" style={{ marginBottom:4 }}>
              <i className="bi bi-person" /><strong>Name:</strong> {call.customerName}
            </div>
            <div className="info-row">
              <i className="bi bi-telephone" /><strong>Phone:</strong> {call.customerPhone}
            </div>
          </div>

          <div className="form-field">
            <label className="form-label">Response Outcome</label>
            {RESPONSE_MESSAGES.map((msg, i) => (
              <button
                key={i}
                className={`preset-option ${!useCustom && selected === msg ? 'selected-success' : ''}`}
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
              Write custom response
            </label>
            {useCustom && (
              <textarea className="form-control-crm" rows={3} placeholder="Describe the outcome..." value={custom} onChange={e => setCustom(e.target.value)} />
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-outline-crm" onClick={onClose}>Cancel</button>
          <button className="btn-success-crm" onClick={handleSend}>
            <i className="bi bi-check2-circle" /> Mark Responded
          </button>
        </div>
      </div>
    </div>
  )
}
