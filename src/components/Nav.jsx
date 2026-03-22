import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Nav({ onSignup }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isHome = location.pathname === '/'

  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`} style={{ zIndex: 800 }}>
      <Link to="/" className="nav-logo" style={{ textDecoration: 'none' }}>
        <div className="logo-mark">S</div>
        <div className="logo-text">Sema<span> Tax</span></div>
      </Link>

      <div className="nav-links">
        {isHome && (
          <>
            <a href="#features">Features</a>
            <a href="#how">How it works</a>
            <a href="#pricing">Pricing</a>
          </>
        )}
        <Link to="/changelog" className={location.pathname === '/changelog' ? 'active' : ''}>Changelog</Link>
        <Link to="/adr" className={location.pathname === '/adr' ? 'active' : ''}>ADR</Link>
      </div>

      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <button className="btn btn-ghost btn-sm" onClick={onSignup}>Sign In</button>
        <button className="btn btn-primary btn-sm" onClick={onSignup}>Start Free →</button>
      </div>
    </nav>
  )
}
