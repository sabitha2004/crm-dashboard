import { useState } from 'react'

export default function SimulateCallModal({ onClose, onSimulate }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')

  const handleSubmit = () => {
    if (!name.trim() || !phone.trim()) return
    onSimulate(name.trim(), phone.trim())
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-title">
            <i className="bi bi-telephone-plus text-primary" />
            Simulate Incoming Call
          </span>
          <button className="icon-btn" onClick={onClose}><i className="bi bi-x-lg" /></button>
        </div>

        <div className="modal-body">
          <p style={{ fontSize:13, color:'var(--gray-500)', marginBottom:16 }}>
            Simulate a customer calling the shop (will be marked as missed).
          </p>
          <div className="form-field">
            <label className="form-label">Customer Name</label>
            <input className="form-control-crm" placeholder="e.g. Ramesh Iyer" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className="form-field">
            <label className="form-label">Customer Phone Number</label>
            <input className="form-control-crm" placeholder="e.g. +91 99999 88888" value={phone} onChange={e => setPhone(e.target.value)} />
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-outline-crm" onClick={onClose}>Cancel</button>
          <button className="btn-primary-crm" onClick={handleSubmit} disabled={!name || !phone}>
            <i className="bi bi-telephone-x-fill" /> Simulate Missed Call
          </button>
        </div>
      </div>
    </div>
  )
}
