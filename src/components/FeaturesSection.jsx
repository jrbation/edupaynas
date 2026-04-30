import '../App.css'

const FEATURES = [
  {
    color: 'indigo',
    icon: '🔗',
    title: 'Soroban Smart Contracts',
    desc: 'Credential registration, duplicate detection, verification gating, and XLM payout logic — all enforced by an immutable Soroban contract on Stellar.',
    bullets: ['register_credential()', 'verify_credential()', 'release_payment()'],
  },
  {
    color: 'emerald',
    icon: '🛡️',
    title: 'Privacy-Preserving Hashing',
    desc: 'Only SHA-256 hashes of credentials are stored on-chain. No personal data, no documents — your privacy is architecturally guaranteed.',
    bullets: ['Zero PII on-chain', 'Client-side hashing', 'GDPR-aligned'],
  },
  {
    color: 'gold',
    icon: '⚡',
    title: 'Instant XLM Settlements',
    desc: 'Conditional payouts settle in ~5 seconds at less than $0.01 per transaction. No banks, no delays, no intermediaries — just Stellar.',
    bullets: ['<$0.01 per tx', '~5s settlement', 'Philippine peso bridgeable'],
  },
  {
    color: 'indigo',
    icon: '🏫',
    title: 'School-Scoped Credential Assets',
    desc: 'Each institution mints its own credential token on Stellar. Students opt-in via trustlines, creating a verifiable, school-scoped credential economy.',
    bullets: ['Custom token per school', 'Trustline-based opt-in', 'Soroban event emission'],
  },
  {
    color: 'emerald',
    icon: '🌏',
    title: 'Built for Filipino Educators',
    desc: 'Designed around the real pain of LET passers and contract educators in the Philippines who lose income waiting for manual credential checks.',
    bullets: ['LET / PRC license support', 'Contract educator payouts', 'Remote work readiness'],
  },
  {
    color: 'gold',
    icon: '🔍',
    title: 'Transparent On-Chain Explorer',
    desc: 'Every registered credential, verification event, and XLM payout is inspectable. Full auditability with zero trust required.',
    bullets: ['Real-time registry', 'Event log transparency', 'Employer-verifiable'],
  },
]

export default function FeaturesSection() {
  return (
    <section id="features" className="features-section">
      <div className="container">
        <div className="section-header animate-fadeInUp">
          <span className="badge badge-gold">🌟 Why EduPay Pinas</span>
          <h2 className="section-title">
            Built for <span className="gradient-text">Trust</span> &amp; <span className="gradient-text-gold">Speed</span>
          </h2>
          <p className="section-desc">
            Every feature is purpose-built for the Philippine education and contract work ecosystem — 
            powered by Stellar's speed, security, and near-zero fees.
          </p>
        </div>

        <div className="features-grid">
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              className={`feature-card ${f.color} animate-fadeInUp`}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className={`feature-icon-wrap ${f.color}`}>{f.icon}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
              <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 6 }}>
                {f.bullets.map(b => (
                  <div key={b} style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    fontSize: '0.8rem', color: 'var(--text-secondary)',
                  }}>
                    <div style={{
                      width: 5, height: 5, borderRadius: '50%',
                      background: f.color === 'indigo' ? 'var(--indigo-light)'
                        : f.color === 'emerald' ? 'var(--emerald-light)'
                        : 'var(--gold-light)',
                      flexShrink: 0,
                    }} />
                    {b}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA band */}
        <div style={{
          marginTop: 64,
          padding: '40px 48px',
          borderRadius: 'var(--radius-xl)',
          background: 'linear-gradient(135deg, rgba(79,70,229,0.15) 0%, rgba(6,182,212,0.1) 100%)',
          border: '1px solid var(--border-strong)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 32,
          flexWrap: 'wrap',
          backdropFilter: 'blur(16px)',
        }}>
          <div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 8 }}>
              Ready to verify your first credential? 🇵🇭
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Join the future of Philippine education credentialing on Stellar Testnet.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a
              href="https://stellar.org/developers"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              📖 Stellar Docs
            </a>
            <button
              className="btn btn-primary"
              onClick={() => document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' })}
            >
              🚀 Open Dashboard
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
