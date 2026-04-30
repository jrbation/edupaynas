import { useState } from 'react'
import { useToast } from '../context/ToastContext'
import { useCredentials } from '../context/CredentialContext'
import { simulateDelay } from '../utils/stellar'
import '../App.css'

export default function VerifyCredential() {
  const { addToast } = useToast()
  const { credentials, updateCredential } = useCredentials()

  const [credId, setCredId] = useState('')
  const [verifier, setVerifier] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!credId.trim()) e.credId = 'Credential ID is required'
    if (!verifier.trim()) e.verifier = 'Verifier address is required'
    return e
  }

  const handleVerify = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    setLoading(true)
    setResult(null)

    try {
      setStep(1)
      await simulateDelay(900)

      // Find credential in registry
      const found = credentials.find(c =>
        c.id.toLowerCase().includes(credId.trim().toLowerCase()) ||
        credId.trim().toLowerCase().includes(c.id.toLowerCase().slice(0, 10))
      )

      setStep(2)
      await simulateDelay(1000)

      if (!found) {
        setResult({ notFound: true, credId: credId.trim() })
        addToast('⚠ Credential not found in registry.', 'warning')
        setLoading(false)
        setStep(0)
        return
      }

      if (found.verified) {
        setResult({ alreadyVerified: true, cred: found })
        addToast('ℹ Credential is already verified.', 'info')
        setLoading(false)
        setStep(0)
        return
      }

      // Mark verified
      updateCredential(found.id, { verified: true, verifier: verifier.trim(), verifiedAt: new Date().toISOString() })
      const updatedCred = { ...found, verified: true, verifier: verifier.trim(), verifiedAt: new Date().toISOString() }
      setResult({ success: true, cred: updatedCred })
      addToast(`✅ Credential verified for ${found.name}!`, 'success')

    } catch (err) {
      addToast('❌ Verification failed. Please try again.', 'error')
    } finally {
      setLoading(false)
      setStep(0)
    }
  }

  const selectFromList = (cred) => {
    setCredId(cred.id)
    setErrors({})
  }

  const stepLabels = ['', 'Querying Soroban contract...', 'Running verification logic...']

  return (
    <div className="panel-grid">
      {/* Form */}
      <div className="panel-card">
        <h3 className="panel-title">✅ Verify Credential</h3>
        <p className="panel-subtitle">
          Confirm on-chain that a credential hash exists and is authentic. 
          Once verified, the XLM payout gate opens.
        </p>

        <form className="panel-form" onSubmit={handleVerify} id="verify-form">
          <div className="form-group">
            <label className="form-label">Credential ID</label>
            <input
              id="input-verify-credid"
              className={`form-input ${errors.credId ? 'error' : ''}`}
              placeholder="Paste credential ID or hash..."
              value={credId}
              onChange={e => { setCredId(e.target.value); setErrors(p => ({ ...p, credId: undefined })) }}
              disabled={loading}
              spellCheck={false}
            />
            {errors.credId
              ? <span className="form-error">⚠ {errors.credId}</span>
              : <span className="form-hint">The 32-byte hex credential ID from the Register step</span>
            }
          </div>

          <div className="form-group">
            <label className="form-label">Verifier Address</label>
            <input
              id="input-verifier-address"
              className={`form-input ${errors.verifier ? 'error' : ''}`}
              placeholder="School anchor or admin address G..."
              value={verifier}
              onChange={e => { setVerifier(e.target.value); setErrors(p => ({ ...p, verifier: undefined })) }}
              disabled={loading}
              spellCheck={false}
            />
            {errors.verifier && <span className="form-error">⚠ {errors.verifier}</span>}
          </div>

          {/* Quick-select from registered */}
          {credentials.length > 0 && (
            <div>
              <div className="form-label" style={{ marginBottom: 8 }}>Quick Select</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {credentials.slice(0, 4).map(c => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => selectFromList(c)}
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: '8px 12px', borderRadius: 'var(--radius-sm)',
                      background: 'rgba(10,12,30,0.6)', border: '1px solid var(--border)',
                      color: 'var(--text-primary)', cursor: 'pointer', fontSize: '0.82rem',
                      textAlign: 'left', transition: 'border-color 0.2s',
                      fontFamily: 'Inter, sans-serif',
                    }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--indigo-light)'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                  >
                    <span>🎓 {c.name} · {c.school.split(' ')[0]}</span>
                    <span className={`badge ${c.verified ? 'badge-emerald' : 'badge-indigo'}`}>
                      {c.verified ? '✓ Verified' : 'Pending'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {loading && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: step === 1 ? '50%' : '90%' }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <div className="spinner" />
                {stepLabels[step]}
              </div>
            </div>
          )}

          <div className="info-box">
            <span className="info-icon">📜</span>
            <span>
              Calls <code style={{ background: 'rgba(79,70,229,0.2)', padding: '1px 5px', borderRadius: 4 }}>verify_credential(id, verifier)</code> on 
              the Soroban contract. Sets verified=true and emits a <em>credential_verified</em> event.
            </span>
          </div>

          <button
            id="btn-verify-submit"
            type="submit"
            className="btn btn-emerald"
            disabled={loading}
            style={{ width: '100%' }}
          >
            {loading ? <><div className="spinner" /> Verifying...</> : '🔍 Verify On-Chain'}
          </button>
        </form>
      </div>

      {/* Result */}
      <div className="panel-card">
        <h3 className="panel-title">🔎 Verification Result</h3>
        <p className="panel-subtitle">
          The Soroban contract response will appear here after verification.
        </p>

        {!result ? (
          <div className="explorer-empty" style={{ padding: '40px 16px' }}>
            <div className="explorer-empty-icon">🔐</div>
            <div className="explorer-empty-title">Awaiting verification</div>
            <div className="explorer-empty-desc">
              Enter a credential ID and verifier address to run on-chain verification.
            </div>
          </div>
        ) : result.notFound ? (
          <div className="result-card error-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div style={{ fontSize: '2rem' }}>❌</div>
              <div>
                <div style={{ fontWeight: 700, color: '#FDA4AF' }}>Credential Not Found</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Not in on-chain registry</div>
              </div>
            </div>
            <div className="result-row">
              <span className="result-label">Queried ID</span>
              <span className="result-value">{result.credId.slice(0, 18)}...</span>
            </div>
            <div style={{ marginTop: 14, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              💡 Make sure you've registered this credential first in the <strong>Register</strong> tab.
            </div>
          </div>
        ) : result.alreadyVerified ? (
          <div className="result-card warning-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div style={{ fontSize: '2rem' }}>⚠️</div>
              <div>
                <div style={{ fontWeight: 700, color: 'var(--gold-light)' }}>Already Verified</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Contract: ERR_ALREADY_VERIFIED</div>
              </div>
            </div>
            {[
              { label: 'Name', value: result.cred.name },
              { label: 'School', value: result.cred.school },
              { label: 'Status', value: '✅ Verified' },
            ].map(r => (
              <div key={r.label} className="result-row">
                <span className="result-label">{r.label}</span>
                <span className="result-value">{r.value}</span>
              </div>
            ))}
            <div style={{ marginTop: 14, fontSize: '0.82rem', color: 'var(--gold-light)' }}>
              💸 XLM payout gate is already open — head to <strong>Payout</strong> tab!
            </div>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{
                width: 44, height: 44, borderRadius: '50%',
                background: 'var(--gradient-emerald)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.3rem', boxShadow: 'var(--shadow-glow-cyan)',
              }}>✅</div>
              <div>
                <div style={{ fontWeight: 700 }}>Verification Successful!</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {new Date(result.cred.verifiedAt).toLocaleString('en-PH')}
                </div>
              </div>
            </div>

            <div className="result-card">
              {[
                { label: 'Name', value: result.cred.name },
                { label: 'School', value: result.cred.school },
                { label: 'Degree', value: result.cred.degree },
                { label: 'Verified', value: '✅ true' },
                { label: 'Verifier', value: verifier.slice(0, 20) + '...' },
                { label: 'Event', value: 'credential_verified' },
              ].map(r => (
                <div key={r.label} className="result-row">
                  <span className="result-label">{r.label}</span>
                  <span className="result-value">{r.value}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 14, padding: '12px 16px', borderRadius: 'var(--radius-md)', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.25)', fontSize: '0.82rem', color: 'var(--emerald-light)' }}>
              🎉 Credential verified on-chain! Head to the <strong>Payout</strong> tab to release the XLM reward.
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
