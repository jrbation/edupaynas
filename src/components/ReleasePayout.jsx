import { useState } from 'react'
import { useToast } from '../context/ToastContext'
import { useCredentials } from '../context/CredentialContext'
import { simulateDelay } from '../utils/stellar'
import '../App.css'

export default function ReleasePayout() {
  const { addToast } = useToast()
  const { credentials, updateCredential } = useCredentials()

  const [credId, setCredId]     = useState('')
  const [amount, setAmount]     = useState('50')
  const [employer, setEmployer] = useState('')
  const [loading, setLoading]   = useState(false)
  const [result, setResult]     = useState(null)
  const [step, setStep]         = useState(0)
  const [errors, setErrors]     = useState({})

  const verifiedCreds = credentials.filter(c => c.verified && !c.paid)
  const paidCreds     = credentials.filter(c => c.paid)

  const validate = () => {
    const e = {}
    if (!credId.trim())   e.credId   = 'Credential ID is required'
    if (!employer.trim()) e.employer  = 'Employer address is required'
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0)
      e.amount = 'Enter a valid XLM amount'
    return e
  }

  const handlePayout = async (ev) => {
    ev.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    setLoading(true)
    setResult(null)

    try {
      setStep(1)
      await simulateDelay(700)

      const found = credentials.find(c =>
        c.id.toLowerCase().includes(credId.trim().toLowerCase()) ||
        credId.trim().toLowerCase().includes(c.id.slice(0, 10).toLowerCase())
      )

      setStep(2)
      await simulateDelay(1100)

      if (!found) {
        setResult({ notFound: true })
        addToast('⚠ Credential not found in registry.', 'warning')
        setLoading(false); setStep(0); return
      }
      if (!found.verified) {
        setResult({ notVerified: true, cred: found })
        addToast('❌ Credential not verified yet.', 'error')
        setLoading(false); setStep(0); return
      }
      if (found.paid) {
        setResult({ alreadyPaid: true, cred: found })
        addToast('ℹ Reward already paid for this credential.', 'info')
        setLoading(false); setStep(0); return
      }

      setStep(3)
      await simulateDelay(900)

      const txId = `TX${Date.now().toString(36).toUpperCase()}`
      updateCredential(found.id, {
        paid: true,
        paidAmount: Number(amount),
        paidAt: new Date().toISOString(),
        employer: employer.trim(),
        txId,
      })
      setResult({ success: true, cred: found, amount: Number(amount), txId })
      addToast(`💸 ${amount} XLM released to ${found.name}!`, 'success')

    } catch (err) {
      addToast('❌ Payout failed. Please try again.', 'error')
    } finally {
      setLoading(false); setStep(0)
    }
  }

  const stepLabels = ['', 'Checking credential status...', 'Running payout gate...', 'Broadcasting XLM transfer...']

  return (
    <div className="panel-grid">
      {/* Form */}
      <div className="panel-card">
        <h3 className="panel-title">💸 Release XLM Payout</h3>
        <p className="panel-subtitle">
          Employer or school anchor triggers conditional XLM payment once 
          on-chain verification passes. Calls <code style={{ background: 'rgba(79,70,229,0.2)', padding: '1px 6px', borderRadius: 4, fontSize: '0.8rem' }}>release_payment</code> on Soroban.
        </p>

        {/* Verified-ready list */}
        {verifiedCreds.length > 0 && (
          <div style={{ marginBottom: 20 }}>
            <div className="form-label" style={{ marginBottom: 8 }}>✅ Ready for Payout</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {verifiedCreds.map(c => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => { setCredId(c.id); setErrors(p => ({ ...p, credId: undefined })) }}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '9px 14px', borderRadius: 'var(--radius-sm)',
                    background: credId === c.id ? 'rgba(16,185,129,0.12)' : 'rgba(10,12,30,0.6)',
                    border: `1px solid ${credId === c.id ? 'rgba(16,185,129,0.5)' : 'var(--border)'}`,
                    color: 'var(--text-primary)', cursor: 'pointer', fontSize: '0.82rem',
                    textAlign: 'left', fontFamily: 'Inter, sans-serif', transition: 'all 0.2s',
                  }}
                >
                  <span>🎓 {c.name} · {c.degree}</span>
                  <span className="badge badge-emerald">Ready</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <form className="panel-form" onSubmit={handlePayout} id="payout-form">
          <div className="form-group">
            <label className="form-label">Credential ID</label>
            <input
              id="input-payout-credid"
              className={`form-input ${errors.credId ? 'error' : ''}`}
              placeholder="Paste credential ID or hash..."
              value={credId}
              onChange={e => { setCredId(e.target.value); setErrors(p => ({ ...p, credId: undefined })) }}
              disabled={loading}
              spellCheck={false}
            />
            {errors.credId && <span className="form-error">⚠ {errors.credId}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Employer / Anchor Address</label>
            <input
              id="input-employer-address"
              className={`form-input ${errors.employer ? 'error' : ''}`}
              placeholder="G... Stellar address of the paying party"
              value={employer}
              onChange={e => { setEmployer(e.target.value); setErrors(p => ({ ...p, employer: undefined })) }}
              disabled={loading}
              spellCheck={false}
            />
            {errors.employer && <span className="form-error">⚠ {errors.employer}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">XLM Amount</label>
            <input
              id="input-xlm-amount"
              type="number"
              min="1"
              className={`form-input ${errors.amount ? 'error' : ''}`}
              placeholder="e.g. 50"
              value={amount}
              onChange={e => { setAmount(e.target.value); setErrors(p => ({ ...p, amount: undefined })) }}
              disabled={loading}
            />
            {errors.amount
              ? <span className="form-error">⚠ {errors.amount}</span>
              : <span className="form-hint">Amount in XLM to transfer (~₱{(Number(amount) * 8.5).toFixed(2)} PHP at current rate)</span>
            }
          </div>

          {/* XLM preview */}
          {amount && !isNaN(Number(amount)) && Number(amount) > 0 && (
            <div className="xlm-display">
              <div className="xlm-amount">{Number(amount).toLocaleString()} XLM</div>
              <div className="xlm-label">≈ ₱{(Number(amount) * 8.5).toFixed(2)} PHP · &lt;$0.01 fee</div>
            </div>
          )}

          {loading && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="progress-bar">
                <div className="progress-fill"
                  style={{ width: step === 1 ? '33%' : step === 2 ? '66%' : '95%' }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <div className="spinner" />
                {stepLabels[step]}
              </div>
            </div>
          )}

          <div className="info-box">
            <span className="info-icon">⚡</span>
            <span>
              XLM settles in ~5 seconds on Stellar. The Soroban contract gates the transfer — 
              payment is blocked if credential is unverified or already paid.
            </span>
          </div>

          <button
            id="btn-payout-submit"
            type="submit"
            className="btn btn-gold"
            disabled={loading}
            style={{ width: '100%' }}
          >
            {loading ? <><div className="spinner" /> Processing...</> : '💸 Release XLM Payout'}
          </button>
        </form>
      </div>

      {/* Result + History */}
      <div className="panel-card">
        <h3 className="panel-title">💳 Payout Result</h3>
        <p className="panel-subtitle">Transaction confirmation and payment history.</p>

        {/* Latest result */}
        {!result ? (
          <div className="explorer-empty" style={{ padding: '32px 16px' }}>
            <div className="explorer-empty-icon">💰</div>
            <div className="explorer-empty-title">No payout yet</div>
            <div className="explorer-empty-desc">
              Select a verified credential and release XLM to see confirmation here.
            </div>
          </div>
        ) : result.notFound ? (
          <div className="result-card error-card" style={{ marginBottom: 16 }}>
            <div style={{ fontWeight: 700, color: '#FDA4AF', marginBottom: 6 }}>❌ Credential Not Found</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>No matching record in the on-chain registry.</div>
          </div>
        ) : result.notVerified ? (
          <div className="result-card error-card" style={{ marginBottom: 16 }}>
            <div style={{ fontWeight: 700, color: '#FDA4AF', marginBottom: 6 }}>🔒 Not Verified</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              {result.cred.name}'s credential must be verified before payout can be released.
            </div>
          </div>
        ) : result.alreadyPaid ? (
          <div className="result-card warning-card" style={{ marginBottom: 16 }}>
            <div style={{ fontWeight: 700, color: 'var(--gold-light)', marginBottom: 6 }}>⚠ Already Paid</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Contract: reward_already_paid</div>
          </div>
        ) : result.success ? (
          <div style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 44, height: 44, borderRadius: '50%', background: 'var(--gradient-gold)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem',
              }}>💸</div>
              <div>
                <div style={{ fontWeight: 700 }}>Payout Released!</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {new Date().toLocaleString('en-PH')}
                </div>
              </div>
            </div>
            <div className="result-card">
              {[
                { label: 'Recipient', value: result.cred.name },
                { label: 'School', value: result.cred.school },
                { label: 'Amount', value: `${result.amount} XLM` },
                { label: 'PHP Equiv.', value: `≈ ₱${(result.amount * 8.5).toFixed(2)}` },
                { label: 'TX ID', value: result.txId },
                { label: 'Event', value: 'payment_released' },
                { label: 'Network', value: 'Stellar Testnet' },
              ].map(r => (
                <div key={r.label} className="result-row">
                  <span className="result-label">{r.label}</span>
                  <span className="result-value">{r.value}</span>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Paid history */}
        {paidCreds.length > 0 && (
          <div>
            <div className="form-label" style={{ marginBottom: 10 }}>📜 Payment History</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {paidCreds.map(c => (
                <div key={c.id} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '10px 14px', borderRadius: 'var(--radius-md)',
                  background: 'rgba(10,12,30,0.5)', border: '1px solid var(--border)',
                  fontSize: '0.82rem',
                }}>
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: 2 }}>🎓 {c.name}</div>
                    <div style={{ color: 'var(--text-muted)' }}>{c.school.split(' ')[0]} · {c.txId}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 700, color: 'var(--gold-light)' }}>{c.paidAmount} XLM</div>
                    <div className="badge badge-emerald" style={{ marginTop: 4 }}>Paid</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
