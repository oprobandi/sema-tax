import React from 'react'

const TESTIMONIALS = [
  {
    stars: 5,
    text: 'Used to spend KES 15,000/month on an accountant just for KRA returns. Sema Tax does it all for KES 2,500. My cash flow has never been better.',
    name: 'James Kamau',
    role: 'SME Owner, Westlands',
    img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop&crop=face',
  },
  {
    stars: 5,
    text: 'As a freelancer, KRA compliance felt completely overwhelming. Sema Tax walked me through everything and filed my first return automatically. Could not be simpler.',
    name: 'Grace Muthoni',
    role: 'Freelance Designer, Nairobi',
    img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=80&h=80&fit=crop&crop=face',
  },
  {
    stars: 5,
    text: 'Our startup was hit with KES 180,000 in penalties before Sema Tax. Since switching — zero penalties, perfect compliance score, and our investors are happy.',
    name: 'Brian Oduor',
    role: 'CEO, TechHub Kenya',
    img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=80&h=80&fit=crop&crop=face',
  },
]

export default function Testimonials() {
  return (
    <section className="section">
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="reveal">
          <div className="label-tag">Kenyans love it</div>
          <h2 className="display" style={{ fontSize: 'clamp(34px,4vw,52px)', color: 'var(--cream)', marginBottom: 8 }}>
            Real businesses,{' '}
            <em className="display-italic" style={{ color: 'var(--gold)' }}>real results</em>
          </h2>
        </div>

        <div className="testi-grid reveal">
          {TESTIMONIALS.map(t => (
            <div key={t.name} className="card testi-card">
              <div className="stars">{'★'.repeat(t.stars)}</div>
              <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7 }}>"{t.text}"</p>
              <div className="testi-author">
                <img src={t.img} alt={t.name} className="testi-avatar" />
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
