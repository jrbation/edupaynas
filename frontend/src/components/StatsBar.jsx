import { useState, useEffect } from 'react'
import '../App.css'

const STATS = [
  { icon: '🎓', end: 1247, suffix: '+', label: 'Credentials Registered' },
  { icon: '✅', end: 938,  suffix: '+', label: 'Verifications Completed' },
  { icon: '💸', end: 42800, suffix: ' XLM', label: 'Total Payouts Issued' },
  { icon: '⚡', end: 99,   suffix: '%',  label: 'Uptime on Testnet' },
]

function useCountUp(end, duration = 1800, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime = null
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(ease * end))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [end, duration, start])
  return count
}

function StatItem({ icon, end, suffix, label, index }) {
  const [visible, setVisible] = useState(false)
  const count = useCountUp(end, 1600, visible)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), index * 150)
    return () => clearTimeout(timer)
  }, [index])

  return (
    <div className="stat-item">
      <div className="stat-icon">{icon}</div>
      <div className="stat-value">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

export default function StatsBar() {
  return (
    <div className="stats-bar">
      <div className="container">
        <div className="stats-grid">
          {STATS.map((s, i) => (
            <StatItem key={s.label} {...s} index={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
