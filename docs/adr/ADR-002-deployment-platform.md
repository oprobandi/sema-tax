# ADR-002: Deploy on Vercel with SPA Rewrite Rules

| Field       | Value                         |
|-------------|-------------------------------|
| **Status**  | Accepted                      |
| **Date**    | 2026-01-15                    |
| **Deciders**| Engineering Lead, DevOps Lead |

---

## Context

Sema Tax needs zero-config CI/CD from GitHub, automatic preview deployments for pull requests, and edge caching geographically close to Kenyan users.

Options evaluated:

- Netlify
- AWS Amplify
- Render
- Vercel ✅
- Cloudflare Pages

---

## Decision

**Vercel** was selected for its Git-native workflow and first-class Vite detection.

A `vercel.json` rewrite rule redirects all paths to `index.html`, enabling React Router's client-side navigation. Build config:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }],
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

Vercel has a **Johannesburg Point of Presence**, which is the closest edge node to Nairobi (~60 ms) compared to US-East (~180 ms). This is a meaningful UX difference for low-powered devices common in the Kenyan SME market.

---

## Consequences

**Positive**
- Free Hobby tier is sufficient for v1.0 (100 GB bandwidth, unlimited deployments).
- Every pull request gets a live preview URL — critical for stakeholder review.
- ~60 ms TTFB from Nairobi vs ~180 ms on a US-East server.
- Build output is plain static HTML/JS/CSS — no vendor lock-in.

**Negative / Trade-offs**
- The Anthropic API key is currently called directly from the browser (see ADR-003). Before production, this must be proxied through a Vercel serverless function under `/api/chat` to avoid key exposure.
- Vercel's free tier limits serverless function execution to 10 seconds — sufficient for chat completions at `max_tokens: 1000`.
- Bandwidth costs at scale: the Business plan (Pro, $20/mo) supports 1 TB — revisit when DAU exceeds ~5,000.

---

## Review Trigger

Revisit if:
- A Node.js / Express backend is required for iTax direct integration (likely v1.2).
- Traffic exceeds Hobby tier limits.
- A Nairobi-region cloud provider (e.g. AWS af-south-1 Cape Town) offers closer latency.
