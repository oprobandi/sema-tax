import React, { useState, useEffect } from 'react'
import { ArrowUpRight, Shield } from 'lucide-react'

const INITIAL_LOGS = [
  { id: 1, status: 'OK',        msg: 'KRA_ITAX_V3_CONNECTION_ESTABLISHED' },
  { id: 2, status: 'SECURE',    msg: 'ETIMS_SIGNATURE_VERIFICATION_ACTIVE' },
  { id: 3, status: 'VALIDATED', msg: 'VAT_RETURN_202502_FILED_SUCCESSFULLY' },
]

const LOG_POOL = [
  'INVOICE_MATCH_COMPLETE',
  'PAYE_OBLIGATION_CHECKED',
  'WITHHOLDING_TAX_UPDATED',
  'FINANCE_ACT_2024_LOADED',
  'COMPLIANCE_SCORE_RECALCULATED',
  'ETIMS_BATCH_TRANSMITTED',
  'KRA_PIN_VERIFIED',
  'VAT3_AUTOFILLED',
  'PENALTY_RISK_CLEARED',
  'INCOME_TAX_RETURN_STAGED',
]

export default function Hero({ onSignup }) {
  const [logs, setLogs] = useState(INITIAL_LOGS)

  useEffect(() => {
    const statuses = ['OK', 'SECURE', 'VALIDATED']
    const interval = setInterval(() => {
      const msg = LOG_POOL[Math.floor(Math.random() * LOG_POOL.length)]
      const status = statuses[Math.floor(Math.random() * statuses.length)]
      const id = `${msg}_${Math.random().toString(36).slice(2,7).toUpperCase()}`
      setLogs(prev => [{ id: Date.now(), status, msg: `${msg}_${Math.random().toString(36).slice(2,6).toUpperCase()}` }, ...prev].slice(0, 6))
    }, 2800)
    return () => clearInterval(interval)
  }, [])

  return (
    <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '120px 5% 80px', position: 'relative', overflow: 'hidden' }}>
      {/* BG */}
      <div className="hero-bg">
        <div className="hero-bg-text">SEMA</div>
        <div className="hero-grid-overlay" />
        <div className="hero-glow" />
        <div className="hero-glow2" />
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', display: 'flex', alignItems: 'center', gap: 60, position: 'relative', zIndex: 2 }} className="hero-layout">
        {/* LEFT */}
        <div style={{ flex: 1, maxWidth: 580, animation: 'slideUp 0.8s ease both' }}>
          <div className="badge" style={{ marginBottom: 26 }}>
            <div className="badge-dot" />
            KRA iTax 3.0 Ready · eTIMS Compliant
          </div>

          <h1 className="display" style={{ fontSize: 'clamp(52px,7.5vw,88px)', color: 'var(--cream)', marginBottom: 22 }}>
            <span style={{ display: 'block' }}>Don't get</span>
            <span className="display-italic" style={{ color: 'var(--gold)', display: 'block' }}>overtaxed.</span>
          </h1>

          <p style={{ fontSize: 17, color: 'var(--muted)', lineHeight: 1.75, marginBottom: 14, maxWidth: 440, borderLeft: '2px solid var(--gold)', paddingLeft: 18 }}>
            Kenya's tax system is fully electronic. If your expenses aren't eTIMS-validated, they don't exist. Sema Tax is the compliance layer that bridges your business and KRA.
          </p>
          <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 34, maxWidth: 440 }}>
            Auto-file VAT, PAYE, Income Tax. Track eTIMS invoices. Zero penalties. Always up to date.
          </p>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button className="btn btn-primary btn-lg" onClick={onSignup}>
              Start Free <ArrowUpRight size={16} />
            </button>
            <button className="btn btn-outline btn-lg" onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}>
              See Features
            </button>
          </div>

          <div style={{ marginTop: 40, display: 'flex', alignItems: 'center', gap: 18 }}>
            <div style={{ display: 'flex' }}>
              {[
                'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
                'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=80&h=80&fit=crop&crop=face',
                'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face',
                'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
              ].map((src, i) => (
                <img key={i} src={src} alt="" style={{
                  width: 34, height: 34, borderRadius: '50%',
                  border: '2px solid var(--bg)',
                  marginLeft: i === 0 ? 0 : -10,
                  objectFit: 'cover'
                }} />
              ))}
            </div>
            <div style={{ fontSize: 13, color: 'var(--muted)' }}>
              <strong style={{ color: 'var(--cream)' }}>12,400+</strong> Kenyan businesses fully compliant
            </div>
          </div>
        </div>

        {/* RIGHT — Terminal */}
        <div style={{ flex: 1, maxWidth: 500, animation: 'slideUp 0.8s 0.2s ease both', opacity: 0, animationFillMode: 'forwards' }}>
          <div className="terminal">
            <div className="terminal-bar">
              <div className="term-dot red" /><div className="term-dot yellow" /><div className="term-dot green" />
              <span style={{ fontSize: 11, color: 'rgba(237,224,208,0.25)', marginLeft: 10, fontFamily: 'Courier New', letterSpacing: 1 }}>
                sematax_compliance_engine v1.0
              </span>
            </div>
            <div className="terminal-body">
              {logs.map(log => (
                <div key={log.id} className="log-line" style={{ animation: 'fade-up-in 0.4s ease' }}>
                  <span className={`log-status ${log.status.toLowerCase()}`}>[{log.status}]</span>
                  <span className="log-msg">{log.msg}</span>
                </div>
              ))}
              <div className="log-line" style={{ marginTop: 8 }}>
                <span style={{ color: 'var(--gold)', fontWeight: 700 }}>&gt;</span>
                <span className="term-cursor" style={{ marginLeft: 8 }} />
              </div>
            </div>
          </div>

          {/* Floating badges */}
          <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
            {[
              { icon: '🇰🇪', label: 'KRA Verified' },
              { icon: '🔒', label: 'AES-256 Encrypted' },
              { icon: '⚡', label: 'Real-time Sync' },
            ].map(b => (
              <div key={b.label} style={{
                display: 'flex', alignItems: 'center', gap: 6,
                background: 'rgba(201,146,42,0.07)',
                border: '1px solid rgba(201,146,42,0.15)',
                borderRadius: 8, padding: '6px 12px',
                fontSize: 12, fontWeight: 600, color: 'var(--muted)'
              }}>
                <span>{b.icon}</span> {b.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
