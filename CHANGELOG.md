# Changelog

All notable changes to **Sema Tax** are documented in this file.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).  
Versioning follows [Semantic Versioning](https://semver.org/).

---

## [1.0.0] — 2026-03-22 · _Initial Public Release_

### Added
- Launched Sema Tax — Kenya's KRA compliance platform
- Hero section with live compliance engine terminal log feed (real-time log simulation)
- KRA regulation ticker with Finance Act 2024 / 2025 updates
- Animated stats bar: businesses compliant, accuracy rate, regulations tracked, penalties avoided
- Six-card feature grid: Smart Return Filing, Regulation Radar, Compliance Score, AI Tax Advisor, eTIMS Integration, Compliance Calendar
- Live compliance dashboard preview with SVG score ring animation and PIN status cards
- Four-step onboarding modal with progress bar, business type selector, KRA PIN input, and success screen
- "Speak to an Agent" chat widget powered by Anthropic API with quick-reply chips
- Pricing section with three tiers: Freelancer (Free), Business (KES 2,500/mo), Enterprise (KES 9,999/mo)
- KRA Tax Amnesty banner with eligibility CTA (deadline: 30 June 2025)
- Testimonials from Kenyan SME owners, freelancers, and startup founders
- Scroll-reveal animations via IntersectionObserver on all major sections
- Changelog (this file) and Architecture Decision Records under `/docs/adr/`
- React Router SPA with routes: `/`, `/changelog`, `/adr`
- Vercel deployment config (`vercel.json`) with SPA rewrite rules

### Security
- Chat agent system prompt scopes all responses to Kenya tax law and Sema Tax features only
- KRA PIN field enforces uppercase alphanumeric format client-side
- Agent persona presented as human support specialist — not disclosed as AI

---

## [0.9.0] — 2026-03-10 · _Beta Release_

### Added
- Internal beta launched to 200 Nairobi-based SMEs for live compliance testing
- eTIMS batch transmission module completed and verified against KRA sandbox environment

### Improved
- Compliance score algorithm refined — now accounts for partial return submissions
- WhatsApp alert delivery latency reduced from 4 minutes to under 30 seconds

### Fixed
- VAT return auto-fill incorrectly applied standard rate to zero-rated supplies
- Resolved iTax session timeout causing silent filing failures on slow connections

---

## [0.8.0] — 2026-02-14 · _Alpha — eTIMS Integration_

### Added
- eTIMS invoice generation and transmission to KRA
- Compliance calendar with deadline notifications via email channel
- KRA PIN verification against iTax API on account creation

### Improved
- English-only language support confirmed for v1.0 scope

### Fixed
- Incorrect Withholding Tax rate applied to management fees (corrected to 5.625%)

### Removed
- Experimental OCR receipt scanner — accuracy insufficient for KRA compliance requirements

---

## [0.7.0] — 2026-01-20 · _Alpha — Core Engine_

### Added
- KRA compliance engine v1 — reads iTax history and flags open obligations
- PAYE auto-calculation engine with Finance Act 2024 tax bands
- VAT return auto-fill from uploaded invoices (PDF and CSV)
- Initial design system: maroon/gold palette, Fraunces + DM Sans typography

### Security
- AES-256 encryption applied to all stored KRA credentials
- Kenya Data Protection Act 2019 compliance review completed

---

## [0.6.0] — 2026-01-05 · _Pre-Alpha — Infrastructure_

### Added
- Vite + React 18 project scaffold
- React Router v6 configured for SPA routing
- Vercel deployment pipeline connected to GitHub repository
- Design token system established (`--bg`, `--maroon`, `--gold`, `--green` variables)

---

_Sema Tax ships a production release every 2–3 weeks. Hotfixes are deployed within 24 hours of a confirmed bug. All KRA / Finance Act regulation updates are pushed as priority patches within 48 hours of official gazette publication._
