import { useState } from 'react'
import { CRMProvider, useCRM } from './context/CRMContext'
import Sidebar from './components/Sidebar'
import AdminPanel from './components/AdminPanel'
import ShopOwnerPanel from './components/ShopOwnerPanel'

const PAGE_TITLES = {
  'admin-dashboard':     'Admin Dashboard',
  'admin-calls':         'Call Logs',
  'admin-notifications': 'Notifications',
  'admin-customers':     'Customers',
  'owner-dashboard':     'Shop Owner Dashboard',
  'owner-alerts':        'My Alerts',
  'owner-followup':      'Follow Up',
}

function Toasts() {
  const { toasts } = useCRM()
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast-item ${t.type}`}>
          <i className={`bi ${t.type==='success' ? 'bi-check-circle-fill' : t.type==='error' ? 'bi-exclamation-circle-fill' : 'bi-info-circle-fill'}`} />
          {t.msg}
        </div>
      ))}
    </div>
  )
}

function AppContent() {
  const [activePanel, setActivePanel] = useState('admin-dashboard')
  const { stats } = useCRM()
  const isAdmin = activePanel.startsWith('admin')

  return (
    <div className="app-layout">
      <Sidebar activePanel={activePanel} setActivePanel={setActivePanel} missedCount={stats.missed} />
      <div className="main-content">
        <div className="topbar">
          <div className="topbar-title">{PAGE_TITLES[activePanel] || 'CRM Dashboard'}</div>
          <div className="topbar-actions">
            <span className="live-dot" style={{ marginRight:4 }} />
            <span style={{ fontSize:12, color:'var(--gray-500)', fontWeight:500, marginRight:4 }}>Live</span>
            <div className="icon-btn">
              <i className="bi bi-bell" />
              {stats.pending > 0 && <span className="notif-dot" />}
            </div>
            <div className="avatar" style={{ background: isAdmin ? 'var(--primary)' : 'var(--success)', fontSize:13 }}>
              {isAdmin ? 'AD' : 'SO'}
            </div>
            <span style={{ fontSize:12.5, fontWeight:600, color:'var(--gray-700)' }}>
              {isAdmin ? 'Admin' : 'Shop Owner'}
            </span>
          </div>
        </div>
        <div className="page-content">
          {isAdmin
            ? <AdminPanel activePage={activePanel} />
            : <ShopOwnerPanel activePage={activePanel} />}
        </div>
      </div>
      <Toasts />
    </div>
  )
}

export default function App() {
  return (
    <CRMProvider>
      <AppContent />
    </CRMProvider>
  )
}
