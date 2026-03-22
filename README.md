# Sema Tax v1.0

**Kenya's KRA compliance platform.** Auto-file VAT, PAYE, Income Tax. Track eTIMS invoices. Stay penalty-free.

---

## Tech Stack

| Layer       | Choice                     |
|-------------|----------------------------|
| Framework   | React 18 + Vite            |
| Routing     | React Router v6            |
| Icons       | Lucide React               |
| Fonts       | Fraunces + DM Sans (Google)|
| Chat        | Anthropic claude-sonnet-4-20250514 |
| Deployment  | Vercel                     |

See `docs/adr/` for all architectural decisions.

---

## Getting Started

```bash
npm install
npm run dev        # development server at http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview production build locally
```

---

## Deploying to Vercel

### Option A — Vercel CLI
```bash
npm install -g vercel
vercel            # follow prompts
```

### Option B — GitHub integration
1. Push this repository to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import repository
3. Vercel auto-detects Vite — no extra config needed
4. `vercel.json` handles SPA routing

### Option C — Drag & drop
```bash
npm run build
# Drag the dist/ folder to vercel.com/new
```

---

## Project Structure

```
sematax/
├── index.html                  # HTML entry point (Google Fonts loaded here)
├── vite.config.js              # Vite build config
├── vercel.json                 # Vercel SPA rewrite rules
├── package.json
├── CHANGELOG.md                # Full version history (Keep a Changelog format)
├── docs/
│   └── adr/
│       ├── ADR-001-frontend-framework.md
│       ├── ADR-002-deployment-platform.md
│       ├── ADR-003-chat-agent-api.md
│       ├── ADR-004-design-system.md
│       └── ADR-005-kra-data-strategy.md
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx                # React entry
    ├── App.jsx                 # Router + global state
    ├── index.css               # Design system (tokens, components, utilities)
    └── components/
        ├── Nav.jsx
        ├── Hero.jsx            # Terminal log feed, hero copy
        ├── Ticker.jsx          # KRA regulation scrolling ticker
        ├── Stats.jsx           # Animated counters
        ├── Features.jsx        # 6-card feature grid
        ├── DashboardPreview.jsx # Live compliance dashboard mock
        ├── HowItWorks.jsx      # 3-step process
        ├── Testimonials.jsx
        ├── Pricing.jsx         # 3 tiers + Tax Amnesty banner
        ├── CTA.jsx
        ├── Footer.jsx
        ├── OnboardingModal.jsx # 4-step signup flow
        ├── ChatWidget.jsx      # "Speak to an Agent" (Anthropic API)
        ├── Toast.jsx
        └── pages/
            ├── Home.jsx        # Assembles all landing page sections
            ├── ChangelogPage.jsx
            └── ADRPage.jsx
```

---

## Routes

| Path         | Component        | Description                    |
|--------------|------------------|--------------------------------|
| `/`          | Home             | Landing page                   |
| `/changelog` | ChangelogPage    | Points to CHANGELOG.md         |
| `/adr`       | ADRPage          | Lists all ADRs with expandable details |

---

## Environment Variables

No `.env` file is required for v1.0. The Anthropic API key is currently embedded in the chat widget for demo purposes.

> ⚠️ **Before production launch:** Move the Anthropic API call to a Vercel serverless function at `api/chat.js` to avoid key exposure in browser network requests. Tracked: issue SEMA-44. See ADR-003 for full details.

---

## Design System

All design tokens are CSS custom properties in `src/index.css`:

| Token        | Value     | Use                          |
|--------------|-----------|------------------------------|
| `--maroon`   | `#6B1A1A` | Brand primary                |
| `--maroon2`  | `#8B2323` | Buttons, active states       |
| `--gold`     | `#C9922A` | Accent, headings             |
| `--gold2`    | `#E0B04A` | Hover gradients              |
| `--green`    | `#16A34A` | Success / CTA (secondary)    |
| `--cream`    | `#F5EFE6` | Primary text                 |

Typography: **Fraunces** (display, serif, italic) + **DM Sans** (body).

See `docs/adr/ADR-004-design-system.md` for the full rationale.

---

## Changelog

See [CHANGELOG.md](./CHANGELOG.md).

---

## Architecture Decisions

See [docs/adr/](./docs/adr/).

---

## Legal

Not an official KRA product. Data handled under the Kenya Data Protection Act 2019.  
© 2025 Sema Tax Technologies Ltd. Nairobi, Kenya.
