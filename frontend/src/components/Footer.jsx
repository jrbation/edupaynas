import '../App.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div className="logo-icon" style={{
                width: 38, height: 38, borderRadius: 10,
                background: 'var(--gradient-brand)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.2rem',
              }}>₱</div>
              <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.2rem', fontWeight: 700 }}>
                EduPay<span style={{ color: 'var(--cyan-light)' }}>Pinas</span>
              </span>
            </div>
            <p className="footer-brand-desc">
              Instant on-chain credential verification and conditional XLM payouts for Filipino 
              graduates and contract educators — powered by Soroban smart contracts on Stellar.
            </p>
            <div className="footer-social">
              {['🐦', '💻', '📄', '🌐'].map((icon, i) => (
                <a key={i} href="#" className="footer-social-link">{icon}</a>
              ))}
            </div>
          </div>

          {/* Product links */}
          <div>
            <div className="footer-col-title">Product</div>
            <div className="footer-links">
              {['Register Credential', 'Verify On-Chain', 'Release Payout', 'Credential Explorer', 'School Anchor'].map(l => (
                <a key={l} href="#dashboard" className="footer-link">{l}</a>
              ))}
            </div>
          </div>

          {/* Resources */}
          <div>
            <div className="footer-col-title">Resources</div>
            <div className="footer-links">
              <a href="https://stellar.org/developers" target="_blank" rel="noreferrer" className="footer-link">Stellar Docs</a>
              <a href="https://developers.stellar.org/docs/smart-contracts" target="_blank" rel="noreferrer" className="footer-link">Soroban Contracts</a>
              <a href="https://laboratory.stellar.org" target="_blank" rel="noreferrer" className="footer-link">Stellar Laboratory</a>
              <a href="https://friendbot.stellar.org" target="_blank" rel="noreferrer" className="footer-link">Testnet Friendbot</a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="footer-link">GitHub Repository</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            © {year} EduPay Pinas · Built for{' '}
            <span style={{ color: 'var(--indigo-light)', fontWeight: 600 }}>
              Build on Stellar: Bootcamp Philippines
            </span>
          </div>
          <div className="footer-stellar">
            <span>⭐</span>
            <span>Powered by Stellar &amp; Soroban</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
