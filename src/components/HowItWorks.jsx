import React from 'react'

const STEPS = [
  { n: '01', title: 'Connect Your PIN', body: 'Enter your KRA PIN and securely link your iTax account. Sema Tax reads your compliance history and flags every open obligation.' },
  { n: '02', title: 'Get Your Score', body: 'Your live compliance score appears instantly. See what\'s due, what\'s overdue, and what Finance Act regulations affect your business type.' },
  { n: '03', title: 'Stay Compliant', body: 'Auto-file returns, receive regulation alerts via WhatsApp or email, and never pay a KRA penalty again. It\'s that simple.' },
]

export default function HowItWorks() {
  return (
    <section className="section" id="how" style={{ background: 'var(--bg2)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="reveal" style={{ textAlign: 'center', maxWidth: 520, margin: '0 auto 0' }}>
          <div className="label-tag">Simple process</div>
          <h2 className="display" style={{ fontSize: 'clamp(34px,4vw,52px)', color: 'var(--cream)', marginBottom: 12 }}>
            Up and compliant{' '}
            <em className="display-italic" style={{ color: 'var(--gold)' }}>in minutes</em>
          </h2>
          <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.7 }}>
            No accounting degree needed. Just connect your KRA PIN and let Sema Tax do the rest.
          </p>
        </div>

        <div className="steps-grid reveal">
          {STEPS.map((s, i) => (
            <div key={s.n} className="step-item">
              <div className="step-num">{s.n}</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: 'var(--cream)', marginBottom: 10, letterSpacing: -0.5 }}>{s.title}</h3>
              <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.65 }}>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
