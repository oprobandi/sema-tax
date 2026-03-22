import React from 'react'
import Footer from '../Footer'
import { Link } from 'react-router-dom'
import { FileText, ArrowLeft } from 'lucide-react'

const LATEST = [
  { type: 'new',      text: 'Launched Sema Tax — Kenya\'s KRA compliance platform' },
  { type: 'new',      text: 'Live compliance engine terminal log feed' },
  { type: 'new',      text: 'Four-step onboarding modal with KRA PIN setup' },
  { type: 'new',      text: '"Speak to an Agent" chat widget (Anthropic API)' },
  { type: 'new',      text: 'Pricing with KRA Tax Amnesty banner (ends 30 June 2025)' },
  { type: 'new',      text: 'CHANGELOG.md + docs/adr/ architecture records' },
  { type: 'security', text: 'AES-256 credential encryption · Kenya Data Protection Act compliant' },
]

const TYPE_STYLE = {
  new:      { bg: 'rgba(22,163,74,0.12)',    color: '#22C55E' },
  fix:      { bg: 'rgba(251,191,36,0.1)',    color: '#FBD24B' },
  improved: { bg: 'rgba(201,146,42,0.1)',    color: 'var(--gold2)' },
  removed:  { bg: 'rgba(239,68,68,0.1)',     color: '#F87171' },
  security: { bg: 'rgba(99,102,241,0.12)',   color: '#A78BFA' },
}

export default function ChangelogPage() {
  return (
    <>
      <div style={{ minHeight: '100vh', paddingTop: 110, paddingBottom: 80 }}>
        <div style={{ maxWidth: 720, margin: '0 auto', padding: '0 5%' }}>

          <Link to="/"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 13, color: 'var(--muted)', marginBottom: 40, textDecoration: 'none' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--cream)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
          >
            <ArrowLeft size={14} /> Back to home
          </Link>

          <div className="label-tag">Release history</div>
          <h1 className="display" style={{ fontSize: 'clamp(40px,5.5vw,60px)', color: 'var(--cream)', marginBottom: 14 }}>
            Changelog
          </h1>
          <p style={{ fontSize: 15.5, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 36, maxWidth: 500 }}>
            All notable changes are documented in{' '}
            <code style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 5, padding: '2px 7px', fontSize: 13, color: 'var(--gold)', fontFamily: 'Courier New, monospace' }}>
              CHANGELOG.md
            </code>{' '}
            at the root of the repository, following{' '}
            <a href="https://keepachangelog.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--gold2)', textDecoration: 'underline', textUnderlineOffset: 3 }}>
              Keep a Changelog
            </a>{' '}
            and{' '}
            <a href="https://semver.org" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--gold2)', textDecoration: 'underline', textUnderlineOffset: 3 }}>
              Semantic Versioning
            </a>.
          </p>

          {/* File card */}
          <a
            href="https://github.com/sematax/sematax/blob/main/CHANGELOG.md"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '18px 22px', background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, textDecoration: 'none', marginBottom: 32, transition: 'all .2s' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(201,146,42,0.45)'; e.currentTarget.style.background = 'var(--bg3)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--bg2)' }}
          >
            <div style={{ width: 42, height: 42, background: 'rgba(201,146,42,0.1)', border: '1px solid var(--border)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FileText size={19} color="var(--gold)" />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--cream)', marginBottom: 2 }}>CHANGELOG.md</div>
              <div style={{ fontSize: 12, color: 'var(--muted)' }}>Root of repository · Keep a Changelog v1.0.0</div>
            </div>
            <div style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--gold)', fontWeight: 700, letterSpacing: 0.5 }}>View on GitHub →</div>
          </a>

          {/* Latest release summary */}
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12 }}>
            Latest release
          </div>
          <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
            <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--green2)', flexShrink: 0 }} />
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--cream)' }}>v1.0.0</span>
              <span style={{ fontSize: 12, color: 'var(--muted)' }}>· 22 March 2026 · Initial Public Release</span>
              <code style={{ marginLeft: 'auto', fontSize: 11, background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 5, padding: '2px 8px', color: 'var(--gold)', fontFamily: 'Courier New, monospace' }}>
                latest
              </code>
            </div>
            {LATEST.map((c, i) => {
              const s = TYPE_STYLE[c.type]
              return (
                <div
                  key={i}
                  style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '11px 20px', borderBottom: i < LATEST.length - 1 ? '1px solid var(--border2)' : 'none' }}
                >
                  <span style={{ display: 'inline-block', fontSize: 9, fontWeight: 800, padding: '2px 7px', borderRadius: 4, letterSpacing: 0.5, textTransform: 'uppercase', background: s.bg, color: s.color, flexShrink: 0, marginTop: 3 }}>
                    {c.type}
                  </span>
                  <span style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.55 }}>{c.text}</span>
                </div>
              )
            })}
          </div>

          {/* Cadence note */}
          <div style={{ marginTop: 30, padding: '18px 20px', background: 'var(--bg2)', border: '1px solid var(--border2)', borderRadius: 12 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--gold)', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 7 }}>
              Release cadence
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.7 }}>
              Sema Tax ships a production release every 2–3 weeks. Hotfixes are deployed within 24 hours of a confirmed bug. KRA / Finance Act regulation updates are pushed as priority patches within 48 hours of official gazette publication.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
