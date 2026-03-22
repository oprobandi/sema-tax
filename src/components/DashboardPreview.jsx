import React, { useEffect, useRef, useState } from 'react'

function ScoreRing({ score, animate }) {
  const circumference = 2 * Math.PI * 30
  const [pct, setPct] = useState(0)

  useEffect(() => {
    if (!animate) return
    let p = 0
    const interval = setInterval(() => {
      p += 1.2
      if (p >= score) { p = score; clearInterval(interval) }
      setPct(p)
    }, 20)
    return () => clearInterval(interval)
  }, [animate, score])

  return (
    <div className="score-ring-wrap">
      <svg width="80" height="80" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r="30" fill="none" stroke="var(--bg4)" strokeWidth="7" />
        <circle cx="40" cy="40" r="30" fill="none" stroke="var(--green2)" strokeWidth="7"
          strokeDasharray={`${(pct / 100) * circumference} ${circumference}`}
          strokeLinecap="round" style={{ transition: 'stroke-dasharray 0.05s linear' }} />
      </svg>
      <div className="score-ring-text">{Math.round(pct)}%</div>
    </div>
  )
}

export default function DashboardPreview() {
  const ref = useRef(null)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimate(true) })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="reveal">
          <div className="label-tag">Live Dashboard</div>
          <h2 className="display" style={{ fontSize: 'clamp(34px,4vw,52px)', color: 'var(--cream)', marginBottom: 8 }}>
            Your compliance,{' '}
            <em className="display-italic" style={{ color: 'var(--gold)' }}>at a glance</em>
          </h2>
        </div>

        <div ref={ref} className="reveal" style={{
          background: 'var(--bg2)', border: '1px solid var(--border)',
          borderRadius: 22, padding: 28, marginTop: 40, overflow: 'hidden'
        }}>
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22, flexWrap: 'wrap', gap: 14 }}>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700, color: 'var(--cream)', marginBottom: 6 }}>
                Compliance Overview — Amara Holdings Ltd
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(22,163,74,0.08)', border: '1px solid rgba(22,163,74,0.2)', borderRadius: 8, padding: '4px 11px', fontSize: 12, fontWeight: 600, color: 'var(--green2)' }}>
                🇰🇪 PIN: A000123456Y · Active
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: 1.5, textTransform: 'uppercase' }}>Compliance</div>
                <div style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: 1.5, textTransform: 'uppercase' }}>Score</div>
              </div>
              <ScoreRing score={87} animate={animate} />
            </div>
          </div>

          {/* Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 18 }} className="dash-cards-wrap">
            {[
              { label: 'VAT Status', val: 'Filed ✓', sub: 'All returns up to date', color: 'var(--green2)' },
              { label: 'PAYE', val: 'Mar 25', sub: 'Due in 3 days', color: '#F5A623' },
              { label: 'Income Tax', val: 'Filed ✓', sub: 'Annual return done', color: 'var(--green2)' },
              { label: 'Penalties', val: 'KES 0', sub: 'Clean record 🎉', color: 'var(--green2)' },
            ].map(c => (
              <div key={c.label} style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 13, padding: 16 }}>
                <div style={{ fontSize: 10, color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 6 }}>{c.label}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 900, color: 'var(--cream)' }}>{c.val}</div>
                <div style={{ fontSize: 11, color: c.color, fontWeight: 600, marginTop: 4 }}>{c.sub}</div>
              </div>
            ))}
          </div>

          {/* Alerts */}
          {[
            { border: 'var(--green2)', icon: '✅', text: 'VAT return for February successfully filed and acknowledged by KRA', sub: 'Filed 19 Feb 2025 · Reference: VAT202502-AF9283' },
            { border: '#F5A623', icon: '⚠️', text: 'PAYE for March 2025 due in 3 days — Sema Tax has pre-filled your return', sub: 'Deadline: 25 March 2025 · Click to review & file →' },
            { border: 'var(--gold)', icon: '📢', text: 'New KRA regulation: eTIMS rollout mandatory for all VAT traders from April 2025', sub: 'Sema Tax already integrated — you\'re ready ✓' },
          ].map((a, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: 14, background: 'var(--bg3)', borderRadius: 12, borderLeft: `3px solid ${a.border}`, marginBottom: i < 2 ? 10 : 0 }}>
              <span style={{ fontSize: 16, marginTop: 2 }}>{a.icon}</span>
              <div>
                <div style={{ fontSize: 13, color: 'var(--text)' }}>{a.text}</div>
                <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 3 }}>{a.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .dash-cards-wrap { grid-template-columns: repeat(2,1fr) !important; }
        }
      `}</style>
    </section>
  )
}
