# ADR-001: Use React + Vite as the Frontend Framework

| Field       | Value                   |
|-------------|-------------------------|
| **Status**  | Accepted                |
| **Date**    | 2026-01-15              |
| **Deciders**| Engineering Lead, CTO   |

---

## Context

Sema Tax requires a fast, interactive single-page application with significant dynamic UI state: multi-step onboarding, compliance dashboard animations, real-time terminal log feeds, and a floating chat widget.

The team evaluated the following options:

- Plain HTML / Vanilla JS
- Vue 3 + Vite
- SvelteKit
- React 18 + Vite ✅
- Next.js (SSR)

---

## Decision

We chose **React 18 with Vite** as the build tool.

React's component model maps cleanly to our modular page sections (Hero, Dashboard, Pricing, ChatWidget, etc.). Vite provides sub-second HMR during development and a lean, tree-shaken production bundle. The ecosystem — React Router v6, Lucide React icons — is mature and reduces the ramp-up time for new engineers joining the Nairobi team.

Next.js was rejected because we have no SSR or SSG requirements at v1.0; the added complexity was not justified. SvelteKit was attractive for bundle size but the smaller ecosystem increases hiring risk.

---

## Consequences

**Positive**
- React Router v6 handles SPA routing cleanly, paired with Vercel's rewrite rules.
- Large talent pool of React developers in Nairobi tech community.
- Lucide React provides a consistent, accessible icon set with zero extra config.

**Negative / Trade-offs**
- Bundle size is larger than a Svelte equivalent (~40 KB gzipped vs ~12 KB). Acceptable for our target audience on mobile broadband (Safaricom 4G average: 18 Mbps).
- Tailwind CSS was considered but rejected — a hand-written CSS design system gives tighter control over the maroon/gold palette without purge-configuration complexity or specificity conflicts.
- `shadcn/ui` and `class-variance-authority` excluded to keep the dependency tree minimal at v1.0.

---

## Review Trigger

Revisit this decision if:
- A mobile app (React Native) is required — at that point a shared component library becomes worthwhile.
- Bundle size becomes a measurable conversion barrier on low-bandwidth connections.
