import React from 'react'
import { FileText, Bell, BarChart2, Brain, Zap, Calendar } from 'lucide-react'

const FEATURES = [
  { icon: <FileText size={20}/>, cls: 'fi-gold', title: 'Smart Return Filing', body: 'Auto-fill VAT, PAYE, Income Tax, and Withholding Tax returns on iTax. One click, zero errors, always on time.' },
  { icon: <Bell size={20}/>, cls: 'fi-maroon', title: 'Regulation Radar', body: 'Real-time alerts when KRA publishes new guidelines, Finance Act changes, or deadline updates — straight to your WhatsApp or email.' },
  { icon: <BarChart2 size={20}/>, cls: 'fi-green', title: 'Compliance Score', body: 'Your live compliance health dashboard. Spot gaps before KRA does. Track your PIN status, history, and outstanding obligations.' },
  { icon: <Brain size={20}/>, cls: 'fi-gold', title: 'AI Tax Advisor', body: 'Ask anything, anytime. Get instant, accurate answers on tax rates, exemptions, and KRA procedures — available 24/7 through the support agent.' },
  { icon: <Zap size={20}/>, cls: 'fi-green', title: 'eTIMS Integration', body: 'Seamlessly generate KRA-compliant electronic tax invoices and have them transmitted to KRA automatically.' },
  { icon: <Calendar size={20}/>, cls: 'fi-maroon', title: 'Compliance Calendar', body: 'Never miss a deadline. Personalised tax calendar with reminders — Monthly VAT, PAYE, Annual Returns, Installment Tax, and more.' },
]

export default function Features() {
  return (
    <section className="section" id="features">
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="reveal">
          <div className="label-tag">Everything you need</div>
          <h2 className="display" style={{ fontSize: 'clamp(34px,4vw,52px)', color: 'var(--cream)', marginBottom: 12 }}>
            KRA compliance,{' '}
            <em className="display-italic" style={{ color: 'var(--gold)', fontStyle: 'italic' }}>fully automated</em>
          </h2>
          <p style={{ fontSize: 15.5, color: 'var(--muted)', maxWidth: 480, lineHeight: 1.7 }}>
            From iTax filing to regulation alerts — Sema Tax handles it so your accountant doesn't have to stay up at night.
          </p>
        </div>
        <div className="features-grid reveal">
          {FEATURES.map(f => (
            <div key={f.title} className="feature-card">
              <div className={`feature-icon ${f.cls}`}>{f.icon}</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 19, fontWeight: 700, color: 'var(--cream)', marginBottom: 9, letterSpacing: -0.5 }}>{f.title}</h3>
              <p style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.65 }}>{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
