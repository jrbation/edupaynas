import '../App.css'

const STEPS = [
  {
    icon: '📋',
    num: 1,
    title: 'Upload Credential Hash',
    desc: 'Graduate or educator uploads a SHA-256 hash of their license or diploma. No PII stored on-chain.',
  },
  {
    icon: '🏫',
    num: 2,
    title: 'School Anchor Issues Asset',
    desc: 'Institution mints a school-scoped credential token on Stellar and opens a trustline for the student.',
  },
  {
    icon: '🔍',
    num: 3,
    title: 'On-Chain Verification',
    desc: 'Soroban smart contract verifies the credential hash instantly — immutable, transparent, tamper-proof.',
  },
  {
    icon: '💸',
    num: 4,
    title: 'XLM Payout Released',
    desc: 'Employer or anchor triggers conditional XLM transfer upon verified status. Settles in ~5 seconds.',
  },
]

export default function HowItWorks() {
  return (
    <section className="how-section">
      <div className="container">
        <div className="section-header animate-fadeInUp">
          <span className="badge badge-cyan">🔄 Process Flow</span>
          <h2 className="section-title">How EduPay Pinas Works</h2>
          <p className="section-desc">
            From credential upload to XLM payout — four steps powered by Soroban smart contracts on the Stellar network.
          </p>
        </div>

        <div className="steps-grid">
          {STEPS.map((step, i) => (
            <div
              key={step.num}
              className={`step-item animate-fadeInUp delay-${(i + 1) * 100}`}
            >
              <div className="step-icon-wrap">
                <span>{step.icon}</span>
                <div className="step-num">{step.num}</div>
              </div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
