import { useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import StatsBar from './components/StatsBar'
import HowItWorks from './components/HowItWorks'
import RegisterCredential from './components/RegisterCredential'
import VerifyCredential from './components/VerifyCredential'
import ReleasePayout from './components/ReleasePayout'
import CredentialExplorer from './components/CredentialExplorer'
import FeaturesSection from './components/FeaturesSection'
import Footer from './components/Footer'
import ToastContainer from './components/ToastContainer'
import { ToastContext } from './context/ToastContext'
import { CredentialContext } from './context/CredentialContext'

function App() {
  const [toasts, setToasts] = useState([])
  const [credentials, setCredentials] = useState([])
  const [activeTab, setActiveTab] = useState('register')

  const addToast = (message, type = 'info') => {
    const id = Date.now() + Math.random()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 4500)
  }

  const addCredential = (cred) => {
    setCredentials(prev => {
      const exists = prev.find(c => c.id === cred.id)
      if (exists) return prev.map(c => c.id === cred.id ? { ...c, ...cred } : c)
      return [cred, ...prev]
    })
  }

  const updateCredential = (id, updates) => {
    setCredentials(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c))
  }

  return (
    <ToastContext.Provider value={{ addToast }}>
      <CredentialContext.Provider value={{ credentials, addCredential, updateCredential }}>
        <div className="app-wrapper">
          <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
          <HeroSection setActiveTab={setActiveTab} />
          <StatsBar />
          <HowItWorks />

          {/* Main Action Panel */}
          <section id="dashboard" className="dashboard-section">
            <div className="container">
              <div className="section-header animate-fadeInUp">
                <span className="badge badge-indigo">⚡ Live Dashboard</span>
                <h2 className="section-title">Credential Command Center</h2>
                <p className="section-desc">
                  Register, verify, and release payouts — all secured on Stellar Testnet.
                </p>
              </div>

              <div className="tab-bar animate-fadeInUp delay-200">
                {[
                  { key: 'register', label: 'Register', icon: '🎓' },
                  { key: 'verify',   label: 'Verify',   icon: '✅' },
                  { key: 'payout',   label: 'Payout',   icon: '💸' },
                  { key: 'explorer', label: 'Explorer',  icon: '🔍' },
                ].map(tab => (
                  <button
                    key={tab.key}
                    id={`tab-${tab.key}`}
                    className={`tab-btn ${activeTab === tab.key ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab.key)}
                  >
                    <span className="tab-icon">{tab.icon}</span>
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>

              <div className="tab-content animate-fadeIn">
                {activeTab === 'register' && <RegisterCredential />}
                {activeTab === 'verify'   && <VerifyCredential />}
                {activeTab === 'payout'   && <ReleasePayout />}
                {activeTab === 'explorer' && <CredentialExplorer />}
              </div>
            </div>
          </section>

          <FeaturesSection />
          <Footer />
          <ToastContainer toasts={toasts} />
        </div>
      </CredentialContext.Provider>
    </ToastContext.Provider>
  )
}

export default App
