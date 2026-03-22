// Ticker.jsx
import React from 'react'

const ITEMS = [
  { tag: 'NEW',      text: 'Finance Act 2024: Digital Service Tax revised to 1.5% of gross transactions' },
  { tag: 'REMINDER', text: 'Monthly VAT returns due on the 20th via iTax portal — auto-filed with Sema Tax' },
  { tag: 'ALERT',    text: 'eTIMS mandatory for all VAT-registered traders — Sema Tax handles this for you' },
  { tag: 'UPDATE',   text: 'Withholding Tax rate on dividends updated — review your books now' },
  { tag: 'NEW',      text: 'Minimum Tax of 1% on gross turnover for loss-making companies' },
  { tag: 'DEADLINE', text: 'Annual Income Tax returns due by 30th June 2025 — get compliant today' },
]
const ALL = [...ITEMS, ...ITEMS]

export default function Ticker() {
  return (
    <div style={{ padding: '16px 0', background: 'var(--bg2)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '0 5%' }}>
        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--gold)', flexShrink: 0, paddingRight: 20, borderRight: '1px solid var(--border)' }}>
          📢 KRA Updates
        </div>
        <div className="ticker-wrap" style={{ flex: 1 }}>
          <div className="ticker-inner">
            {ALL.map((item, i) => (
              <div key={i} className="ticker-item">
                <span className="ticker-tag">{item.tag}</span>
                {item.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
