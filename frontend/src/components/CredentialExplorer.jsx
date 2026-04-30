import { useState } from 'react'
import { useCredentials } from '../context/CredentialContext'
import '../App.css'

const DEMO_CREDS = [
  {
    id: 'a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6',
    name: 'Maria Santos',
    school: 'University of the Philippines',
    degree: 'B.S. Education',
    wallet: 'GBZX...Y4RQ',
    verified: true,
    paid: true,
    paidAmount: 50,
    timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
    txId: 'TXDEMO01',
  },
  {
    id: 'b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7',
    name: 'Juan dela Cruz',
    school: 'Polytechnic University of the Philippines',
    degree: 'Certificate in Teaching (LET)',
    wallet: 'GCAB...X2WK',
    verified: true,
    paid: false,
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    txId: 'TXDEMO02',
  },
  {
    id: 'c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8',
    name: 'Ana Reyes',
    school: 'De La Salle University',
    degree: 'M.A. Teaching',
    wallet: 'GDKL...P9NM',
    verified: false,
    paid: false,
    timestamp: new Date(Date.now() - 3600000 * 3).toISOString(),
    txId: null,
  },
]

function StatusBadge({ cred }) {
  if (cred.paid)     return <span className="badge badge-emerald">💸 Paid</span>
  if (cred.verified) return <span className="badge badge-cyan">✅ Verified</span>
  return <span className="badge badge-indigo">⏳ Pending</span>
}

export default function CredentialExplorer() {
  const { credentials } = useCredentials()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  const allCreds = [...(credentials.length > 0 ? credentials : DEMO_CREDS)]

  const filtered = allCreds.filter(c => {
    const matchSearch =
      !search ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.school.toLowerCase().includes(search.toLowerCase()) ||
      c.degree.toLowerCase().includes(search.toLowerCase()) ||
      c.id.toLowerCase().includes(search.toLowerCase())

    const matchFilter =
      filter === 'all' ||
      (filter === 'verified' && c.verified && !c.paid) ||
      (filter === 'paid' && c.paid) ||
      (filter === 'pending' && !c.verified)

    return matchSearch && matchFilter
  })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Top bar */}
      <div className="panel-card" style={{ padding: '20px 28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 220 }}>
            <input
              id="explorer-search"
              className="form-input"
              placeholder="🔍  Search by name, school, degree or hash..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ margin: 0 }}
            />
          </div>

          <div style={{ display: 'flex', gap: 6 }}>
            {[
              { key: 'all',      label: 'All', count: allCreds.length },
              { key: 'pending',  label: 'Pending', count: allCreds.filter(c => !c.verified).length },
              { key: 'verified', label: 'Verified', count: allCreds.filter(c => c.verified && !c.paid).length },
              { key: 'paid',     label: 'Paid', count: allCreds.filter(c => c.paid).length },
            ].map(f => (
              <button
                key={f.key}
                id={`filter-${f.key}`}
                onClick={() => setFilter(f.key)}
                style={{
                  padding: '7px 14px', borderRadius: 'var(--radius-sm)',
                  border: '1px solid',
                  borderColor: filter === f.key ? 'var(--indigo-light)' : 'var(--border)',
                  background: filter === f.key ? 'rgba(79,70,229,0.18)' : 'transparent',
                  color: filter === f.key ? 'var(--indigo-light)' : 'var(--text-secondary)',
                  cursor: 'pointer', fontSize: '0.82rem', fontWeight: 600,
                  fontFamily: 'Inter, sans-serif', transition: 'all 0.2s',
                  display: 'flex', alignItems: 'center', gap: 6,
                }}
              >
                {f.label}
                <span style={{
                  padding: '1px 7px', borderRadius: 10,
                  background: filter === f.key ? 'rgba(99,102,241,0.3)' : 'rgba(255,255,255,0.06)',
                  fontSize: '0.75rem',
                }}>{f.count}</span>
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            <span className="status-dot live" />
            Live · {allCreds.length} credential{allCreds.length !== 1 ? 's' : ''}
          </div>
        </div>
      </div>

      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {[
          {
            icon: '🎓', label: 'Total Registered',
            value: allCreds.length, color: 'var(--indigo-light)',
            bg: 'rgba(79,70,229,0.08)', border: 'rgba(79,70,229,0.2)',
          },
          {
            icon: '✅', label: 'Verified On-Chain',
            value: allCreds.filter(c => c.verified).length, color: 'var(--cyan-light)',
            bg: 'rgba(6,182,212,0.08)', border: 'rgba(6,182,212,0.2)',
          },
          {
            icon: '💸', label: 'XLM Paid Out',
            value: allCreds.filter(c => c.paid).reduce((s, c) => s + (c.paidAmount || 0), 0) + ' XLM',
            color: 'var(--emerald-light)',
            bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.2)',
          },
        ].map(s => (
          <div key={s.label} style={{
            padding: '16px 20px', borderRadius: 'var(--radius-lg)',
            background: s.bg, border: `1px solid ${s.border}`,
            display: 'flex', alignItems: 'center', gap: 14,
          }}>
            <div style={{ fontSize: '1.8rem' }}>{s.icon}</div>
            <div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'Outfit, sans-serif', color: s.color }}>{s.value}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* List */}
      <div className="panel-card">
        {filtered.length === 0 ? (
          <div className="explorer-empty">
            <div className="explorer-empty-icon">🔍</div>
            <div className="explorer-empty-title">No credentials found</div>
            <div className="explorer-empty-desc">
              {search ? `No results for "${search}"` : 'No credentials match this filter.'}
            </div>
          </div>
        ) : (
          <div className="cred-list">
            {filtered.map((c, i) => (
              <div key={c.id} className="cred-list-item animate-fadeInUp" style={{ animationDelay: `${i * 0.05}s` }}>
                <div>
                  <div className="cred-list-name">{c.name}</div>
                  <div className="cred-list-meta">{c.school} · {c.degree}</div>
                  <div className="cred-list-hash">
                    #{c.id.slice(0, 16)}...{c.id.slice(-8)}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 4 }}>
                    {new Date(c.timestamp).toLocaleString('en-PH', { dateStyle: 'medium', timeStyle: 'short' })}
                  </div>
                </div>
                <div className="cred-list-badges">
                  <StatusBadge cred={c} />
                  {c.paid && (
                    <span className="badge badge-gold">
                      💰 {c.paidAmount} XLM
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
