import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Home from './components/pages/Home'
import ChangelogPage from './components/pages/ChangelogPage'
import ADRPage from './components/pages/ADRPage'
import OnboardingModal from './components/OnboardingModal'
import ChatWidget from './components/ChatWidget'
export default function App() {
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [toast, setToast] = useState(null)

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(null), 3500)
  }

  return (
    <>
      <Nav onSignup={() => setShowOnboarding(true)} />

      <Routes>
        <Route path="/" element={<Home onSignup={() => setShowOnboarding(true)} showToast={showToast} />} />
        <Route path="/changelog" element={<ChangelogPage />} />
        <Route path="/adr" element={<ADRPage />} />
      </Routes>

      <ChatWidget />

      {showOnboarding && (
        <OnboardingModal
          onClose={() => setShowOnboarding(false)}
          showToast={showToast}
        />
      )}

      {toast && <div className="toast">{toast}</div>}
    </>
  )
}
