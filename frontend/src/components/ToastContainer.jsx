import { useEffect, useState } from 'react'
import '../App.css'

const ICONS = {
  success: '✅',
  error:   '❌',
  info:    'ℹ️',
  warning: '⚠️',
}

function Toast({ id, message, type }) {
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setExiting(true), 3800)
    return () => clearTimeout(timer)
  }, [])

  const toastStyle = {
    opacity: exiting ? 0 : 1,
    transform: exiting ? 'translateX(20px)' : 'translateX(0)',
    transition: 'all 0.3s ease',
  }

  return (
    <div className={`toast toast-${type}`} style={toastStyle}>
      <span style={{ fontSize: '1rem', flexShrink: 0 }}>{ICONS[type]}</span>
      <span style={{ flex: 1 }}>{message}</span>
    </div>
  )
}

export default function ToastContainer({ toasts }) {
  if (!toasts.length) return null
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <Toast key={t.id} {...t} />
      ))}
    </div>
  )
}
