import React, { useState } from 'react'
import Footer from '../Footer'
import { Link } from 'react-router-dom'
import { FileText, ArrowLeft, ChevronDown, ChevronRight } from 'lucide-react'

const ADRS = [
  {
    id: 'ADR-001',
    file: 'ADR-001-frontend-framework.md',
    title: 'Use React + Vite as the Frontend Framework',
    status: 'accepted',
    date: '2026-01-15',
    summary: 'React 18 + Vite selected over Vue 3, SvelteKit, and Next.js. Chosen for component model suitability, mature ecosystem, and Nairobi developer availability.',
  },
  {
    id: 'ADR-002',
    file: 'ADR-002-deployment-platform.md',
    title: 'Deploy on Vercel with SPA Rewrite Rules',
    status: 'accepted',
    date: '2026-01-15',
    summary: 'Vercel selected over Netlify, AWS Amplify, and Render. Johannesburg PoP provides ~60 ms TTFB from Nairobi. vercel.json rewrite rule enables React Router client-side navigation.',
  },
  {
    id: 'ADR-003',
    file: 'ADR-003-chat-agent-api.md',
    title: 'Anthropic Claude API for the Support Agent Chat Widget',
    status: 'accepted',
    date: '2026-01-20',
    summary: 'claude-sonnet-4-20250514 selected for 24/7 KRA compliance support. Agent presented as human specialist "Amara". Direct browser API call must be proxied before production (tracked: SEMA-44).',
  },
  {
    id: 'ADR-004',
    file: 'ADR-004-design-system.md',
    title: 'Maroon + Gold Design System',
    status: 'accepted',
    date: '2026-01-10',
    summary: 'Dark maroon/gold palette chosen to differentiate from the 73% of Kenyan fintech products using light emerald glassmorphism. Fraunces serif + DM Sans body. Green reserved for success states only.',
  },
  {
    id: 'ADR-005',
    file: 'ADR-005-kra-data-strategy.md',
    title: 'KRA Compliance Data — Read-Only iTax Integration at v1.0',
    status: 'accepted',
    date: '2026-02-01',
    summary: 'Headless browser (Puppeteer) against iTax portal for read-only compliance data at v1.0. True auto-filing deferred to v1.2 pending legal review. Formal KRA API partnership in progress (target Q3 2026).',
  },
]

const STATUS_STYLE = {
  accepted:   { bg: 'rgba(22,163,74,0.12)',  color: '#22C55E',  label: 'Accepted'   },
  proposed:   { bg: 'rgba(251,191,36,0.1)',  color: '#FBD24B',  label: 'Proposed'   },
  deprecated: { bg: 'rgba(239,68,68,0.1)',   color: '#F87171',  label: 'Deprecated' },
  superseded: { bg: 'rgba(156,163,175,0.1)', color: '#9CA3AF',  label: 'Superseded' },
}

function ADRCard({ adr }) {
  const [expanded, setExpanded] = useState(false)
  const s = STATUS_STYLE[adr.status]

  return (
    <div
      style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, marginBottom: 14, overflow: 'hidden', transition: 'border .2s' }}
      onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(201,146,42,0.3)'}
      onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
    >
      {/* Header row — always visible */}
      <div
        style={{ padding: '18px 22px', cursor: 'pointer', display: 'flex', alignItems: 'flex-start', gap: 16 }}
        onClick={() => setExpanded(x => !x)}
      >
        <div style={{ width: 40, height: 40, background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <FileText size={16} color="var(--gold)" />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, flexWrap: 'wrap', marginBottom: 5 }}>
            <code style={{ fontSize: 11, fontWeight: 800, color: 'var(--gold)', letterSpacing: 1.5, fontFamily: 'Courier New, monospace' }}>
              {adr.id}
            </code>
            <span style={{ display: 'inline-block', fontSize: 9, fontWeight: 800, padding: '2px 8px', borderRadius: 4, letterSpacing: 0.5, textTransform: 'uppercase', background: s.bg, color: s.color }}>
              {s.label}
            </span>
            <span style={{ fontSize: 11, color: 'var(--muted)', marginLeft: 'auto' }}>{adr.date}</span>
          </div>
          <div style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--cream)', marginBottom: 5 }}>{adr.title}</div>
          <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6 }}>{adr.summary}</div>
        </div>
        <div style={{ color: 'var(--muted)', flexShrink: 0, marginTop: 2 }}>
          {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </div>
      </div>

      {/* Expanded — link to file */}
      {expanded && (
        <div style={{ padding: '0 22px 18px', borderTop: '1px solid var(--border2)', paddingTop: 16 }}>
          <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 12, lineHeight: 1.6 }}>
            Full decision record including context, alternatives considered, and consequences is in the repository under{' '}
            <code style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 4, padding: '1px 6px', fontSize: 11.5, color: 'var(--gold)', fontFamily: 'Courier New, monospace' }}>
              docs/adr/{adr.file}
            </code>
          </div>
          <a
            href={`https://github.com/sematax/sematax/blob/main/docs/adr/${adr.file}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '8px 16px', background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 9, fontSize: 12.5, fontWeight: 600, color: 'var(--cream)', textDecoration: 'none', transition: 'all .2s' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(201,146,42,0.45)'; e.currentTarget.style.color = 'var(--gold)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--cream)' }}
          >
            <FileText size={13} />
            View {adr.file}
          </a>
        </div>
      )}
    </div>
  )
}

export default function ADRPage() {
  return (
    <>
      <div style={{ minHeight: '100vh', paddingTop: 110, paddingBottom: 80 }}>
        <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 5%' }}>

          <Link to="/"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 13, color: 'var(--muted)', marginBottom: 40, textDecoration: 'none' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--cream)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
          >
            <ArrowLeft size={14} /> Back to home
          </Link>

          <div className="label-tag">Technical decisions</div>
          <h1 className="display" style={{ fontSize: 'clamp(40px,5.5vw,60px)', color: 'var(--cream)', marginBottom: 14 }}>
            Architecture Decision Records
          </h1>
          <p style={{ fontSize: 15.5, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 10, maxWidth: 560 }}>
            Every significant technical decision made during Sema Tax development is recorded as an ADR. Each record documents the context, the decision, and its consequences.
          </p>
          <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 40, maxWidth: 560 }}>
            Source files live under{' '}
            <code style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 5, padding: '2px 7px', fontSize: 12.5, color: 'var(--gold)', fontFamily: 'Courier New, monospace' }}>
              docs/adr/
            </code>{' '}
            in the repository root, formatted as Markdown.
          </p>

          {/* Status legend */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 30 }}>
            {Object.values(STATUS_STYLE).map(s => (
              <span key={s.label} style={{ display: 'inline-block', fontSize: 9, fontWeight: 800, padding: '3px 9px', borderRadius: 4, letterSpacing: 0.5, textTransform: 'uppercase', background: s.bg, color: s.color }}>
                {s.label}
              </span>
            ))}
            <span style={{ fontSize: 12, color: 'var(--muted)', alignSelf: 'center', marginLeft: 4 }}>— click any record to expand</span>
          </div>

          {/* ADR cards */}
          {ADRS.map(adr => <ADRCard key={adr.id} adr={adr} />)}

          {/* Adding new ADRs note */}
          <div style={{ marginTop: 16, padding: '18px 20px', background: 'var(--bg2)', border: '1px solid var(--border2)', borderRadius: 12 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--gold)', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 7 }}>
              Adding new ADRs
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 8 }}>
              New decisions are added as <code style={{ background: 'var(--bg3)', borderRadius: 4, padding: '1px 6px', fontSize: 12, color: 'var(--gold2)', fontFamily: 'Courier New, monospace' }}>ADR-XXX-short-title.md</code> files in <code style={{ background: 'var(--bg3)', borderRadius: 4, padding: '1px 6px', fontSize: 12, color: 'var(--gold2)', fontFamily: 'Courier New, monospace' }}>docs/adr/</code>. Statuses progress through <strong style={{ color: 'var(--cream)' }}>Proposed → Accepted → Deprecated / Superseded</strong>.
            </p>
            <p style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.7 }}>
              Any change that affects the tech stack, infrastructure, data architecture, or security model requires an ADR before the pull request is merged.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
