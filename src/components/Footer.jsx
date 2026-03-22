import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)', padding: '56px 5% 28px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40, marginBottom: 40 }} className="footer-grid-inner">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 14 }}>
              <div className="logo-mark">S</div>
              <div className="logo-text">Sema<span> Tax</span></div>
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.7, maxWidth: 250 }}>
              Kenya's most trusted KRA compliance platform. Built in Nairobi, for Kenyan businesses.
            </p>
            <div style={{ display: 'flex', gap: 9, marginTop: 18 }}>
              {['𝕏', 'in', '📱'].map(icon => (
                <div key={icon} style={{ width: 34, height: 34, background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, cursor: 'pointer' }}>
                  {icon}
                </div>
              ))}
            </div>
          </div>

          {[
            { title: 'Product', links: ['Features', 'Pricing', 'Dashboard', 'API Docs', 'Changelog'] },
            { title: 'Resources', links: ['KRA Guide 2025', 'Tax Calculator', 'Regulation Blog', 'Community', 'Support'] },
            { title: 'Company', links: ['About Sema Tax', 'Careers', 'Privacy Policy', 'Terms of Service', 'ADR'] },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 14 }}>
                {col.title}
              </h4>
              {col.links.map(link => (
                link === 'Changelog' ? (
                  <Link key={link} to="/changelog" style={{ display: 'block', fontSize: 13.5, color: 'var(--muted)', marginBottom: 10, textDecoration: 'none', transition: 'color .2s' }}
                    onMouseEnter={e => e.target.style.color = 'var(--cream)'}
                    onMouseLeave={e => e.target.style.color = 'var(--muted)'}
                  >{link}</Link>
                ) : link === 'ADR' ? (
                  <Link key={link} to="/adr" style={{ display: 'block', fontSize: 13.5, color: 'var(--muted)', marginBottom: 10, textDecoration: 'none', transition: 'color .2s' }}
                    onMouseEnter={e => e.target.style.color = 'var(--cream)'}
                    onMouseLeave={e => e.target.style.color = 'var(--muted)'}
                  >{link}</Link>
                ) : (
                  <a key={link} href="#" style={{ display: 'block', fontSize: 13.5, color: 'var(--muted)', marginBottom: 10, textDecoration: 'none', transition: 'color .2s' }}
                    onMouseEnter={e => e.target.style.color = 'var(--cream)'}
                    onMouseLeave={e => e.target.style.color = 'var(--muted)'}
                  >{link}</a>
                )
              ))}
            </div>
          ))}
        </div>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 22, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <p style={{ fontSize: 12.5, color: 'var(--muted)' }}>
            © 2025 Sema Tax Technologies Ltd. Nairobi, Kenya · Registered with{' '}
            <span style={{ color: 'var(--gold)' }}>KRA</span>
          </p>
          <p style={{ fontSize: 11.5, color: 'var(--muted)' }}>
            Not an official KRA product · Data protected under Kenya Data Protection Act 2019
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid-inner { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .footer-grid-inner { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  )
}
