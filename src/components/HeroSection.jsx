import '../App.css'

export default function HeroSection({ setActiveTab }) {
  const scrollToDashboard = (tab) => {
    setActiveTab(tab)
    setTimeout(() => {
      document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' })
    }, 50)
  }

  return (
    <section className="hero-section">
      <div className="hero-orbs">
        <div className="hero-orb orb-1" />
        <div className="hero-orb orb-2" />
        <div className="hero-orb orb-3" />
      </div>

      <div className="container">
        <div className="hero-grid">
          {/* LEFT — copy */}
          <div className="hero-content">
            <div className="hero-eyebrow animate-fadeInUp">
              <span className="hero-flag">🇵🇭</span>
              <span className="badge badge-indigo">Built on Stellar · Soroban Smart Contract</span>
            </div>

            <h1 className="hero-title animate-fadeInUp delay-100">
              Credentials
              <span className="line-accent">Verified On-Chain.</span>
              <span className="line-gold">Paid in Seconds.</span>
            </h1>

            <p className="hero-desc animate-fadeInUp delay-200">
              EduPay Pinas eliminates bureaucratic delays for Filipino graduates and
              contract educators. Upload a license hash, get a school-scoped credential
              minted on Stellar, and receive XLM the moment verification passes —
              all for less than $0.01.
            </p>

            <div className="hero-ctas animate-fadeInUp delay-300">
              <button
                id="hero-cta-register"
                className="btn btn-primary btn-lg"
                onClick={() => scrollToDashboard('register')}
              >
                🎓 Register Credential
              </button>
              <button
                id="hero-cta-verify"
                className="btn btn-secondary btn-lg"
                onClick={() => scrollToDashboard('verify')}
              >
                ✅ Verify & Pay
              </button>
            </div>

            <div className="hero-stats animate-fadeInUp delay-400">
              <div className="hero-stat">
                <div className="hero-stat-value">&lt;$0.01</div>
                <div className="hero-stat-label">Per transaction</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">5s</div>
                <div className="hero-stat-label">Settlement time</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">100%</div>
                <div className="hero-stat-label">On-chain verifiable</div>
              </div>
            </div>
          </div>

          {/* RIGHT — credential card visual */}
          <div className="hero-visual animate-fadeInUp delay-300">
            <div className="hero-card-stack">
              {/* Back cards */}
              <div className="credential-card-3d card-back2">
                <div style={{ height: 120 }} />
              </div>
              <div className="credential-card-3d card-back1">
                <div style={{ height: 120 }} />
              </div>

              {/* Main card */}
              <div className="credential-card-3d card-main">
                <div className="cred-card-header">
                  <div>
                    <div className="cred-card-school">University of the Philippines</div>
                  </div>
                  <div className="cred-card-verified-icon">✅</div>
                </div>

                <div className="cred-card-name">Maria Santos</div>
                <div className="cred-card-degree">B.S. Education · Magna Cum Laude</div>

                <div className="cred-card-hash">
                  0x4a7f2e9b1c8d3a6f5e2b9c4d7f1a8e3b<br />
                  ...credential hash on Stellar
                </div>

                <div className="cred-card-footer">
                  <div className="cred-card-stellar">
                    <span>⭐</span> Stellar Testnet
                  </div>
                  <div className="xlm-pill">+50 XLM</div>
                </div>
              </div>

              {/* Floating indicators */}
              <div className="floating-tx">
                ✓ Verified · 2.3s ago
              </div>
              <div className="floating-xlm">
                💸 50 XLM Paid
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
