import { useState } from 'react'
import { useToast } from '../context/ToastContext'
import { useCredentials } from '../context/CredentialContext'
import { generateCredentialId, generateAddress, simulateDelay } from '../utils/stellar'
import '../App.css'

const SCHOOLS = [
  'University of the Philippines',
  'Ateneo de Manila University',
  'De La Salle University',
  'University of Santo Tomas',
  'Polytechnic University of the Philippines',
  'Mindanao State University',
  'University of San Carlos',
  'Xavier University',
]

const DEGREES = [
  'B.S. Education',
  'B.S. Computer Science',
  'B.S. Nursing',
  'B.S. Engineering',
  'B.A. Communications',
  'M.A. Teaching',
  'Ph.D. Education',
  'Certificate in Teaching (LET)',
]

export default function RegisterCredential() {
  const { addToast } = useToast()
  const { addCredential } = useCredentials()

  const [form, setForm] = useState({
    name: '',
    school: '',
    degree: '',
    walletAddress: '',
    file: null,
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [step, setStep] = useState(0) // 0=idle, 1=hashing, 2=submitting, 3=done

  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name = 'Full name is required'
    if (!form.school)         e.school = 'Please select a school'
    if (!form.degree)         e.degree = 'Please select a degree'
    if (!form.walletAddress.trim()) e.walletAddress = 'Stellar wallet address required'
    else if (form.walletAddress.trim().length < 20) e.walletAddress = 'Enter a valid Stellar address'
    return e
  }

  const handleChange = (k, v) => {
    setForm(prev => ({ ...prev, [k]: v }))
    if (errors[k]) setErrors(prev => ({ ...prev, [k]: undefined }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    setLoading(true)
    setResult(null)

    try {
      // Step 1: Hash
      setStep(1)
      await simulateDelay(800)

      const credId = generateCredentialId(form.name, form.school, form.degree)
      const schoolAsset = generateAddress()

      // Step 2: Submit
      setStep(2)
      await simulateDelay(1200)

      // Step 3: Done
      setStep(3)
      const cred = {
        id: credId,
        name: form.name,
        school: form.school,
        degree: form.degree,
        wallet: form.walletAddress.trim(),
        schoolAsset,
        verified: false,
        paid: false,
        timestamp: new Date().toISOString(),
        txHash: `${credId.slice(0,8)}...${credId.slice(-8)}`,
      }

      addCredential(cred)
      setResult(cred)
      addToast(`✅ Credential registered for ${form.name}!`, 'success')
      setForm({ name: '', school: '', degree: '', walletAddress: '', file: null })
    } catch (err) {
      addToast('❌ Registration failed. Please try again.', 'error')
    } finally {
      setLoading(false)
      setStep(0)
    }
  }

  const stepLabels = ['', 'Hashing credential...', 'Submitting to Soroban...', 'Registered!']

  return (
    <div className="panel-grid">
      {/* Form */}
      <div className="panel-card">
        <h3 className="panel-title">🎓 Register Credential</h3>
        <p className="panel-subtitle">
          Submit your academic credential hash to the Soroban smart contract on Stellar Testnet. 
          No personally identifiable data is stored on-chain.
        </p>

        <form className="panel-form" onSubmit={handleSubmit} id="register-form">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              id="input-name"
              className={`form-input ${errors.name ? 'error' : ''}`}
              placeholder="e.g. Maria Santos"
              value={form.name}
              onChange={e => handleChange('name', e.target.value)}
              disabled={loading}
            />
            {errors.name && <span className="form-error">⚠ {errors.name}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">School / Institution</label>
            <select
              id="input-school"
              className={`form-input ${errors.school ? 'error' : ''}`}
              value={form.school}
              onChange={e => handleChange('school', e.target.value)}
              disabled={loading}
              style={{ cursor: 'pointer' }}
            >
              <option value="">Select school...</option>
              {SCHOOLS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            {errors.school && <span className="form-error">⚠ {errors.school}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Degree / Certificate</label>
            <select
              id="input-degree"
              className={`form-input ${errors.degree ? 'error' : ''}`}
              value={form.degree}
              onChange={e => handleChange('degree', e.target.value)}
              disabled={loading}
              style={{ cursor: 'pointer' }}
            >
              <option value="">Select degree...</option>
              {DEGREES.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            {errors.degree && <span className="form-error">⚠ {errors.degree}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Stellar Wallet Address</label>
            <input
              id="input-wallet"
              className={`form-input ${errors.walletAddress ? 'error' : ''}`}
              placeholder="G... or C... Stellar address"
              value={form.walletAddress}
              onChange={e => handleChange('walletAddress', e.target.value)}
              disabled={loading}
              spellCheck={false}
            />
            {errors.walletAddress
              ? <span className="form-error">⚠ {errors.walletAddress}</span>
              : <span className="form-hint">Your Stellar Testnet wallet that will receive XLM payouts</span>
            }
          </div>

          {/* Progress indicator */}
          {loading && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: step === 1 ? '40%' : step === 2 ? '80%' : '100%' }}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <div className="spinner" />
                {stepLabels[step]}
              </div>
            </div>
          )}

          <div className="info-box">
            <span className="info-icon">🔒</span>
            <span>
              Your credential is hashed client-side before submission. Only the hash is stored 
              on Soroban — your documents stay private.
            </span>
          </div>

          <button
            id="btn-register-submit"
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            style={{ width: '100%', marginTop: 4 }}
          >
            {loading ? <><div className="spinner" /> Processing...</> : '🚀 Register Credential'}
          </button>
        </form>
      </div>

      {/* Result panel */}
      <div className="panel-card">
        <h3 className="panel-title">📋 Registration Result</h3>
        <p className="panel-subtitle">
          On-chain transaction details will appear here after successful registration.
        </p>

        {!result ? (
          <div className="explorer-empty" style={{ padding: '40px 16px' }}>
            <div className="explorer-empty-icon">📂</div>
            <div className="explorer-empty-title">No result yet</div>
            <div className="explorer-empty-desc">
              Fill in the form and register a credential to see on-chain details here.
            </div>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{
                width: 44, height: 44, borderRadius: '50%',
                background: 'var(--gradient-emerald)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.3rem',
              }}>✅</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1rem' }}>Credential Registered!</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {new Date(result.timestamp).toLocaleString('en-PH')}
                </div>
              </div>
            </div>

            <div className="result-card">
              {[
                { label: 'Name', value: result.name },
                { label: 'School', value: result.school },
                { label: 'Degree', value: result.degree },
                { label: 'Status', value: '⏳ Pending Verification' },
                { label: 'Credential ID', value: result.id.slice(0, 20) + '...' },
                { label: 'School Asset', value: result.schoolAsset.slice(0, 20) + '...' },
                { label: 'Wallet', value: result.wallet.slice(0, 20) + '...' },
              ].map(r => (
                <div key={r.label} className="result-row">
                  <span className="result-label">{r.label}</span>
                  <span className="result-value">{r.value}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 16, padding: '12px 16px', borderRadius: 'var(--radius-md)', background: 'rgba(79,70,229,0.08)', border: '1px solid rgba(79,70,229,0.2)', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              🔗 <strong style={{ color: 'var(--indigo-light)' }}>Soroban TX:</strong>{' '}
              <span style={{ fontFamily: 'monospace' }}>{result.txHash}</span>
            </div>

            <div style={{ marginTop: 12, padding: '10px 16px', borderRadius: 'var(--radius-md)', background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)', fontSize: '0.82rem', color: 'var(--gold-light)' }}>
              💡 Next step: Go to <strong>Verify</strong> tab to verify this credential and unlock XLM payout.
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
