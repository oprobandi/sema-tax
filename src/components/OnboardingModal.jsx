import React, { useState } from 'react'
import { X } from 'lucide-react'

const BUSINESS_TYPES = [
  { icon: '👩‍💻', label: 'Freelancer', sub: 'Solo professional' },
  { icon: '🏪', label: 'SME', sub: 'Small business' },
  { icon: '🚀', label: 'Startup', sub: 'Fast-growing' },
  { icon: '🏢', label: 'Enterprise', sub: 'Large org / Group' },
]

const TAX_TYPES = ['VAT', 'PAYE', 'Income Tax', 'Withholding Tax', 'Turnover Tax', 'Corporate Tax']

export default function OnboardingModal({ onClose, showToast }) {
  const [step, setStep] = useState(1)
  const [data, setData] = useState({ fname: '', lname: '', email: '', phone: '', type: '', taxes: [], kraPin: '' })
  const [loadPct, setLoadPct] = useState(0)

  const progressPct = (step / 4) * 100

  const nextStep = () => {
    if (step === 3) {
      setStep(4)
      // animate loading bar
      let pct = 0
      const interval = setInterval(() => {
        pct += Math.random() * 18
        if (pct >= 100) { pct = 100; clearInterval(interval) }
        setLoadPct(Math.min(pct, 100))
      }, 200)
    } else {
      setStep(s => s + 1)
    }
  }

  const toggleTax = (t) => {
    setData(d => ({
      ...d,
      taxes: d.taxes.includes(t) ? d.taxes.filter(x => x !== t) : [...d.taxes, t]
    }))
  }

  const StepDots = () => (
    <div className="step-dots">
      {[1,2,3,4].map(i => (
        <div key={i} className={`step-dot${i === step ? ' active' : i < step ? ' done' : ''}`} />
      ))}
    </div>
  )

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <button
          onClick={onClose}
          style={{
            position: 'absolute', top: 16, right: 16,
            background: 'var(--bg3)', border: '1px solid var(--border)',
            color: 'var(--muted)', width: 30, height: 30, borderRadius: 7,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          <X size={14} />
        </button>

        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 22 }}>
          <div className="logo-mark">S</div>
          <div className="logo-text">Sema<span> Tax</span></div>
        </div>

        <StepDots />
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>

        {/* STEP 1 — Account */}
        {step === 1 && (
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 900, color: 'var(--cream)', letterSpacing: -1, marginBottom: 4 }}>
              Create your account
            </h2>
            <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 22 }}>
              Join 12,400+ compliant Kenyan businesses
            </p>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">First Name</label>
                <input className="form-input" placeholder="Amara" value={data.fname} onChange={e => setData(d => ({ ...d, fname: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Last Name</label>
                <input className="form-input" placeholder="Wanjiku" value={data.lname} onChange={e => setData(d => ({ ...d, lname: e.target.value }))} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-input" type="email" placeholder="amara@company.co.ke" value={data.email} onChange={e => setData(d => ({ ...d, email: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input className="form-input" placeholder="07XX XXX XXX" value={data.phone} onChange={e => setData(d => ({ ...d, phone: e.target.value }))} />
            </div>
            <button className="btn btn-primary btn-full btn-lg" style={{ marginTop: 4 }} onClick={nextStep}>
              Continue →
            </button>
            <div className="divider"><span>or</span></div>
            <button className="btn btn-outline btn-full" onClick={() => showToast('Google Sign-In coming soon')}>
              🌐 Continue with Google
            </button>
            <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--muted)', marginTop: 14 }}>
              Already have an account?{' '}
              <span style={{ color: 'var(--gold)', cursor: 'pointer' }} onClick={onClose}>Sign in</span>
            </p>
          </div>
        )}

        {/* STEP 2 — Business Type */}
        {step === 2 && (
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 900, color: 'var(--cream)', letterSpacing: -1, marginBottom: 4 }}>
              What describes you?
            </h2>
            <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 22 }}>
              We'll personalise your compliance dashboard
            </p>
            <div className="onboard-grid">
              {BUSINESS_TYPES.map(t => (
                <div
                  key={t.label}
                  className={`onboard-opt${data.type === t.label ? ' selected' : ''}`}
                  onClick={() => setData(d => ({ ...d, type: t.label }))}
                >
                  <div className="onboard-opt-icon">{t.icon}</div>
                  <div className="onboard-opt-label">{t.label}</div>
                  <div className="onboard-opt-sub">{t.sub}</div>
                </div>
              ))}
            </div>
            <button className="btn btn-primary btn-full btn-lg" onClick={nextStep} disabled={!data.type}
              style={{ opacity: data.type ? 1 : 0.5 }}>
              Continue →
            </button>
          </div>
        )}

        {/* STEP 3 — KRA PIN */}
        {step === 3 && (
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 900, color: 'var(--cream)', letterSpacing: -1, marginBottom: 4 }}>
              Set up your KRA PIN
            </h2>
            <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 22 }}>
              We'll check your compliance status instantly
            </p>
            <div className="form-group">
              <label className="form-label">KRA PIN Number</label>
              <input
                className="form-input"
                placeholder="A000000000X"
                style={{ letterSpacing: 2, textTransform: 'uppercase', fontSize: 16 }}
                value={data.kraPin}
                onChange={e => setData(d => ({ ...d, kraPin: e.target.value.toUpperCase() }))}
              />
            </div>
            <div style={{
              background: 'rgba(201,146,42,0.05)', border: '1px solid rgba(201,146,42,0.15)',
              borderRadius: 12, padding: 13, marginBottom: 18, fontSize: 13, color: 'var(--muted)'
            }}>
              🔒 <strong style={{ color: 'var(--cream)' }}>Bank-grade AES-256 encryption.</strong>{' '}
              Sema Tax files on your behalf but cannot access funds.
            </div>
            <div className="form-group">
              <label className="form-label">Your Tax Obligations</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>
                {TAX_TYPES.map(t => (
                  <div
                    key={t}
                    className={`tag-chip${data.taxes.includes(t) ? ' selected' : ''}`}
                    onClick={() => toggleTax(t)}
                  >
                    {t}
                  </div>
                ))}
              </div>
            </div>
            <button className="btn btn-primary btn-full btn-lg" style={{ marginTop: 4 }} onClick={nextStep}>
              Create Account →
            </button>
          </div>
        )}

        {/* STEP 4 — Success */}
        {step === 4 && (
          <div style={{ textAlign: 'center' }}>
            <div style={{
              width: 68, height: 68,
              background: 'rgba(22,163,74,0.12)',
              border: '2px solid var(--green2)',
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 30, margin: '0 auto 18px'
            }}>
              🎉
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 900, color: 'var(--green2)', letterSpacing: -1, marginBottom: 6 }}>
              You're all set!
            </h2>
            <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 24 }}>
              Welcome, <strong style={{ color: 'var(--cream)' }}>{data.fname || 'friend'}</strong>. Building your compliance dashboard…
            </p>
            <div style={{ background: 'var(--bg3)', borderRadius: 12, padding: 18, marginBottom: 22 }}>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 10 }}>Checking KRA status… 🔍</div>
              <div style={{ height: 5, background: 'var(--bg4)', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{
                  height: '100%',
                  background: 'linear-gradient(90deg, var(--gold), var(--green2))',
                  borderRadius: 3,
                  width: `${loadPct}%`,
                  transition: 'width 0.25s ease'
                }} />
              </div>
              <div style={{ fontSize: 11, color: loadPct === 100 ? 'var(--green2)' : 'var(--muted)', marginTop: 8 }}>
                {loadPct < 40 ? 'Connecting to KRA iTax…'
                  : loadPct < 80 ? 'Verifying PIN & obligations…'
                  : loadPct < 100 ? 'Loading compliance history…'
                  : '✅ Compliance status loaded!'}
              </div>
            </div>
            <button
              className="btn btn-green btn-full btn-lg"
              onClick={() => { onClose(); showToast('🎉 Welcome to Sema Tax! Your dashboard is ready.') }}
            >
              Go to Dashboard →
            </button>
            <p style={{ fontSize: 11, color: 'var(--muted)', marginTop: 12 }}>Check your email for login details</p>
          </div>
        )}
      </div>
    </div>
  )
}
