# ADR-005: KRA Compliance Data Strategy — Read-Only iTax Integration at v1.0

| Field       | Value                                      |
|-------------|--------------------------------------------|
| **Status**  | Accepted                                   |
| **Date**    | 2026-02-01                                 |
| **Deciders**| CTO, Legal Counsel, Engineering Lead       |

---

## Context

Sema Tax's core value proposition is automated KRA compliance. This requires accessing a user's iTax account to read their filing history, open obligations, and PIN status — and ultimately filing returns on their behalf.

The iTax portal does not offer a public API. Integration options are:

1. **Screen-scraping / headless browser** — automated login to the iTax portal using stored credentials
2. **User-delegated manual export** — user downloads iTax data and uploads CSV/PDF to Sema Tax
3. **KRA API partnership** — formal data-sharing agreement with KRA (requires regulatory approval)
4. **Hybrid: scraping + user confirmation** — automated read, user-confirmed write

---

## Decision

At **v1.0**, Sema Tax implements a **read-only headless browser integration** against the iTax portal using Puppeteer running in a Vercel serverless function. Users provide their iTax credentials, which are stored encrypted (AES-256) and used solely for compliance data retrieval and return pre-filling.

**Filing** at v1.0 requires the user to review pre-filled returns and submit manually via a guided in-app walkthrough that opens the iTax portal in a new tab with values pre-populated. True auto-filing (one-click submit) is deferred to v1.2 pending legal review.

This decision is explicitly flagged to the user in the onboarding modal:  
_"Sema Tax reads your iTax data and pre-fills your returns. You review and submit. We cannot withdraw funds or submit without your confirmation."_

---

## Consequences

**Positive**
- Delivers core value (compliance visibility and return pre-filling) without waiting for a formal KRA API partnership.
- User retains final submit control — reduces legal exposure at launch.
- AES-256 credential storage is industry standard.

**Negative / Trade-offs**
- iTax portal changes (HTML structure, login flow) will break the scraper. An engineering rotation must monitor iTax for UI changes.
- Storing user credentials creates a high-value attack target. Mitigations: credential encryption at rest, zero plaintext logging, short-lived session tokens.
- KRA has not formally sanctioned third-party screen-scraping. Legal review confirmed this is a grey area under the Kenya Information and Communications Act. A formal KRA partnership letter is in progress (target: Q3 2026).
- Puppeteer serverless function cold starts add ~1.5 seconds to the initial compliance scan. Acceptable at v1.0; optimise with warmed instances at scale.

---

## Review Trigger

Revisit when:
- KRA publishes an official open API (expected with iTax v4, no confirmed date).
- Legal counsel advises the grey-area risk is no longer acceptable.
- A formal data-sharing MOU with KRA is signed.
