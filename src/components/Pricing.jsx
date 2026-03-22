import React from 'react'
import { Check, X } from 'lucide-react'

const PLANS = [
  {
    name: 'Freelancer',
    price: '0',
    period: 'Free forever',
    features: [
      { ok: true,  text: 'AI compliance chat (10/month)' },
      { ok: true,  text: 'Compliance calendar & alerts' },
      { ok: true,  text: 'KRA regulation updates' },
      { ok: true,  text: '1 tax return filing/month' },
      { ok: false, text: 'Auto-filing & eTIMS' },
      { ok: false, text: 'WhatsApp alerts' },
    ],
    cta: 'Get started free',
    variant: 'outline',
    featured: false,
  },
  {
    name: 'Business',
    price: '2,500',
    period: 'per month · billed monthly',
    features: [
      { ok: true, text: 'Unlimited compliance queries' },
      { ok: true, text: 'Auto VAT & PAYE filing' },
      { ok: true, text: 'eTIMS integration' },
      { ok: true, text: 'WhatsApp & email alerts' },
      { ok: true, text: 'Live compliance dashboard' },
      { ok: true, text: '14-day free trial' },
    ],
    cta: 'Start 14-day trial',
    variant: 'primary',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: '9,999',
    period: 'per month',
    features: [
      { ok: true, text: 'Multi-company (up to 20 PINs)' },
      { ok: true, text: 'Dedicated compliance manager' },
      { ok: true, text: 'Custom API access' },
      { ok: true, text: 'Full audit trail & reports' },
      { ok: true, text: 'SLA & priority support' },
      { ok: true, text: 'Custom onboarding' },
    ],
    cta: 'Contact sales',
    variant: 'maroon',
    featured: false,
  },
]

export default function Pricing({ onSignup }) {
  return (
    <section className="section" id="pricing" style={{ background: 'var(--bg2)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Tax Amnesty Banner */}
        <div className="reveal" style={{
          background: 'linear-gradient(135deg, rgba(107,26,26,0.3), rgba(42,12,15,0.5))',
          border: '1px solid rgba(201,146,42,0.3)',
          borderRadius: 16, padding: '18px 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 14, marginBottom: 56
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 24 }}>🚨</span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--cream)', marginBottom: 2 }}>
                KRA Tax Amnesty — Ending 30 June 2025
              </div>
              <div style={{ fontSize: 13, color: 'var(--muted)' }}>
                Waive penalties & interest on historical tax liabilities. Check your eligibility now — Sema Tax helps you apply.
              </div>
            </div>
          </div>
          <button className="btn btn-green btn-sm" onClick={onSignup} style={{ whiteSpace: 'nowrap' }}>
            Check Eligibility →
          </button>
        </div>

        <div className="reveal" style={{ textAlign: 'center', maxWidth: 520, margin: '0 auto' }}>
          <div className="label-tag">Transparent pricing</div>
          <h2 className="display" style={{ fontSize: 'clamp(34px,4vw,52px)', color: 'var(--cream)', marginBottom: 12 }}>
            Plans for every{' '}
            <em className="display-italic" style={{ color: 'var(--gold)' }}>Kenyan business</em>
          </h2>
          <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.7 }}>
            All plans include KRA regulation updates and compliance alerts. No hidden fees.
          </p>
        </div>

        <div className="pricing-grid reveal">
          {PLANS.map(plan => (
            <div key={plan.name} className={`card pricing-card${plan.featured ? ' featured' : ''}`}>
              {plan.featured && <div className="popular-tag">Most Popular</div>}
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 10 }}>
                {plan.name}
              </div>
              <div className="price-num">
                <sup>KES </sup>{plan.price}
              </div>
              <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 20 }}>{plan.period}</div>
              <ul className="price-features">
                {plan.features.map(f => (
                  <li key={f.text}>
                    <span className={f.ok ? 'ok' : 'no'}>
                      {f.ok ? <Check size={14} /> : <X size={14} />}
                    </span>
                    <span style={{ color: f.ok ? 'var(--muted)' : 'var(--bg4)' }}>{f.text}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`btn btn-${plan.variant} btn-full`}
                style={{ padding: '13px 20px', fontSize: 14 }}
                onClick={onSignup}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
