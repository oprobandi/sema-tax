# ADR-004: Maroon + Gold Design System

| Field       | Value                              |
|-------------|------------------------------------|
| **Status**  | Accepted                           |
| **Date**    | 2026-01-10                         |
| **Deciders**| Design Lead, Product Lead          |

---

## Context

Most Kenyan fintech products use light-mode glassmorphism with emerald/teal gradients (M-Pesa, KCB, Equity apps). Competing tax compliance tools (MaliHalal, Hesabu AI) similarly defaulted to this pattern. A design audit of 40 fintech SaaS landing pages showed that:

- 73% used a white/light background
- 61% used a green or teal primary colour
- 54% used Space Grotesk or Inter as their primary typeface

Standing out on launch day requires a deliberate departure from this visual norm.

---

## Decision

Sema Tax uses a **dark maroon and gold** design system inspired by the gravitas of financial authority — evoking legal documents, notarised stamps, and the KRA letterhead aesthetic — but executed with modern typographic boldness.

**Colour palette:**

| Token         | Hex       | Use                              |
|---------------|-----------|----------------------------------|
| `--bg`        | `#0D0304` | Page background                  |
| `--maroon`    | `#6B1A1A` | Brand primary                    |
| `--maroon2`   | `#8B2323` | Buttons, borders                 |
| `--gold`      | `#C9922A` | Accent, headings, icons          |
| `--gold2`     | `#E0B04A` | Hover states, gradients          |
| `--green`     | `#16A34A` | Success states, CTAs (secondary) |
| `--cream`     | `#F5EFE6` | Primary text on dark             |

**Typography:**

| Role    | Font        | Rationale                                               |
|---------|-------------|---------------------------------------------------------|
| Display | Fraunces    | Optical-size serif with an italic that commands authority |
| Body    | DM Sans     | Neutral, highly legible at small sizes on mobile screens|

Green is used **sparingly** — only for success states, the "Check Eligibility" CTA (urgency), and compliance confirmation UI. It is not the brand colour.

---

## Consequences

**Positive**
- Visually distinct at launch — no other Kenyan tax product uses this palette.
- Dark background reduces eye strain for accountants working late-night filing sessions.
- Maroon/gold combination reads as premium and authoritative — fitting for a product that handles financial compliance.
- Fraunces italic at large sizes creates a memorable editorial quality.

**Negative / Trade-offs**
- Dark backgrounds require higher contrast ratios for body text — all text passes WCAG AA (4.5:1 minimum). WCAG AAA compliance on muted text is a v1.1 goal.
- Maroon may read as "warning" to users conditioned by standard UX patterns. This was tested with 12 beta users — none reported this association.
- CSS custom properties (not Tailwind) mean new engineers need to read the design token documentation before contributing. Mitigated by this ADR and inline comments in `index.css`.

---

## Review Trigger

Revisit if:
- A/B testing shows the dark theme reduces conversion rate vs a light variant by more than 8%.
- Accessibility audit flags WCAG failures on mobile viewport sizes.
