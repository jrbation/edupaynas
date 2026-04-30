import '../App.css'

const MOCK_CONTRACT = 'CAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABSC4'

export default function Navbar({ activeTab, setActiveTab }) {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <a href="#" className="navbar-logo">
          <div className="logo-icon">₱</div>
          <span className="logo-name">EduPay<span>Pinas</span></span>
        </a>

        <div className="navbar-links">
          {[
            { key: 'register', label: 'Register' },
            { key: 'verify',   label: 'Verify' },
            { key: 'payout',   label: 'Payout' },
            { key: 'explorer', label: 'Explorer' },
          ].map(item => (
            <button
              key={item.key}
              className={`nav-link ${activeTab === item.key ? 'active' : ''}`}
              onClick={() => {
                setActiveTab(item.key)
                document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              {item.label}
            </button>
          ))}
          <a href="#features" className="nav-link">Features</a>
        </div>

        <div className="navbar-actions">
          <div className="stellar-badge">
            <span className="status-dot live" />
            Stellar Testnet
          </div>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Launch App
          </button>
        </div>
      </div>
    </nav>
  )
}
