import { createContext, useContext, useState, useCallback } from 'react'

const CRMContext = createContext(null)

const COLORS = ['#1a56db','#0e9f6e','#e3a008','#e02424','#0694a2','#7e3af2']

const INITIAL_CALLS = [
  {
    id: 1, customerName: 'Rajesh Kumar', customerPhone: '+91 98765 43210',
    callTime: '2025-01-13T09:15:00', status: 'missed',
    adminNotified: true, ownerNotified: true,
    adminMessage: 'Customer tried to contact you. Please call back.',
    ownerMessages: ['Customer called but you did not answer', 'Please follow up with this customer'],
    responseMessage: '', resolvedAt: null, avatar: '#1a56db', initials: 'RK',
  },
  {
    id: 2, customerName: 'Priya Sharma', customerPhone: '+91 87654 32109',
    callTime: '2025-01-13T10:30:00', status: 'responded',
    adminNotified: true, ownerNotified: true,
    adminMessage: 'Customer tried to contact you. Please call back.',
    ownerMessages: ['Customer called but you did not answer'],
    responseMessage: 'Customer issue resolved', resolvedAt: '2025-01-13T11:00:00',
    avatar: '#0e9f6e', initials: 'PS',
  },
  {
    id: 3, customerName: 'Arjun Mehta', customerPhone: '+91 76543 21098',
    callTime: '2025-01-13T11:45:00', status: 'missed',
    adminNotified: false, ownerNotified: false,
    adminMessage: '', ownerMessages: [],
    responseMessage: '', resolvedAt: null, avatar: '#e3a008', initials: 'AM',
  },
  {
    id: 4, customerName: 'Sunita Patel', customerPhone: '+91 65432 10987',
    callTime: '2025-01-13T12:00:00', status: 'responded',
    adminNotified: true, ownerNotified: true,
    adminMessage: 'Customer tried to contact you. Please call back.',
    ownerMessages: ['Customer called but you did not answer','Customer is waiting for your response'],
    responseMessage: 'Order confirmed', resolvedAt: '2025-01-13T12:45:00',
    avatar: '#e02424', initials: 'SP',
  },
  {
    id: 5, customerName: 'Vikram Singh', customerPhone: '+91 54321 09876',
    callTime: '2025-01-13T13:20:00', status: 'missed',
    adminNotified: true, ownerNotified: false,
    adminMessage: 'Urgent: Customer needs immediate callback.',
    ownerMessages: [],
    responseMessage: '', resolvedAt: null, avatar: '#0694a2', initials: 'VS',
  },
]

export const ADMIN_MESSAGES = [
  'Customer tried to contact you. Please call back.',
  'Urgent: Customer needs immediate callback.',
  'Customer is waiting for your response.',
  'Please follow up with this customer ASAP.',
  'Customer has an urgent query. Please respond.',
]

export const OWNER_MESSAGES = [
  'Customer called but you did not answer',
  'Please follow up with this customer',
  'Customer is waiting for your response',
  'Urgent: Customer needs your attention',
  'Customer tried to reach you multiple times',
]

export const RESPONSE_MESSAGES = [
  'Customer issue resolved',
  'Order confirmed',
  'Customer will visit the shop later',
  'Callback completed successfully',
  'Appointment scheduled with customer',
  'Query addressed and customer satisfied',
]

export function CRMProvider({ children }) {
  const [calls, setCalls] = useState(INITIAL_CALLS)
  const [toasts, setToasts] = useState([])

  const showToast = useCallback((msg, type = 'success') => {
    const id = Date.now()
    setToasts(t => [...t, { id, msg, type }])
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500)
  }, [])

  const sendAdminNotification = useCallback((callId, message) => {
    setCalls(prev => prev.map(c =>
      c.id === callId
        ? { ...c, adminNotified: true, adminMessage: message, ownerNotified: true, ownerMessages: [...c.ownerMessages, message] }
        : c
    ))
    showToast('Notification sent to Shop Owner!', 'success')
  }, [showToast])

  const markResponded = useCallback((callId, responseMessage) => {
    setCalls(prev => prev.map(c =>
      c.id === callId
        ? { ...c, status: 'responded', responseMessage, resolvedAt: new Date().toISOString() }
        : c
    ))
    showToast('Status updated to Responded!', 'success')
  }, [showToast])

  const simulateMissedCall = useCallback((name, phone) => {
    const initials = name.trim().split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    const avatar = COLORS[Math.floor(Math.random() * COLORS.length)]
    setCalls(prev => [{
      id: Date.now(), customerName: name, customerPhone: phone,
      callTime: new Date().toISOString(), status: 'missed',
      adminNotified: false, ownerNotified: false,
      adminMessage: '', ownerMessages: [],
      responseMessage: '', resolvedAt: null, avatar, initials,
    }, ...prev])
    showToast(`Missed call from ${name}!`, 'error')
  }, [showToast])

  const stats = {
    total: calls.length,
    missed: calls.filter(c => c.status === 'missed').length,
    responded: calls.filter(c => c.status === 'responded').length,
    pending: calls.filter(c => c.status === 'missed' && !c.ownerNotified).length,
  }

  return (
    <CRMContext.Provider value={{ calls, stats, toasts, showToast, sendAdminNotification, markResponded, simulateMissedCall }}>
      {children}
    </CRMContext.Provider>
  )
}

export function useCRM() {
  return useContext(CRMContext)
}
