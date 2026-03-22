import React from 'react'
import { ArrowUpRight } from 'lucide-react'

export default function CTA({ onSignup }) {
  return (
    <section className="section" style={{ textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 60% 70% at 50% 50%, rgba(107,26,26,0.15) 0%, transparent 70%)'
      }} />
      <div style={{ position: 'relative', zIndex: 2 }} className="reveal">
        <div className="label-tag">Join Kenya's compliance revolution</div>
        <h2 className="display" style={{ fontSize: 'clamp(38px,5.5vw,68px)', color: 'var(--cream)', marginBottom: 14 }}>
          Stop paying KRA penalties.
          <br />
          <em className="display-italic" style={{ color: 'var(--gold)' }}>Start using Sema Tax.</em>
        </h2>
        <p style={{ fontSize: 17, color: 'var(--muted)', marginBottom: 36 }}>
          Setup takes under 3 minutes. No credit card required.
        </p>
        <button className="btn btn-primary btn-lg" onClick={onSignup} style={{ margin: '0 auto', fontSize: 16, padding: '18px 40px' }}>
          Create free account <ArrowUpRight size={18} />
        </button>
        <div style={{ marginTop: 22, fontSize: 13, color: 'var(--muted)' }}>
          Trusted by <strong style={{ color: 'var(--cream)' }}>12,400+</strong> Kenyan businesses ·{' '}
          <strong style={{ color: 'var(--cream)' }}>KES 3.2B</strong> in penalties avoided
        </div>
      </div>
    </section>
  )
}
