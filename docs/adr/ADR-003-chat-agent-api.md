# ADR-003: Anthropic Claude API for the Support Agent Chat Widget

| Field       | Value                              |
|-------------|------------------------------------|
| **Status**  | Accepted                           |
| **Date**    | 2026-01-20                         |
| **Deciders**| Product Lead, Engineering Lead     |

---

## Context

Users need 24/7 answers about KRA compliance: tax rates, deadlines, eTIMS procedures, Finance Act changes, and penalty calculations. Delivering this reliably requires either a knowledge base with a rule-based lookup system or a large language model that has internalised Kenya tax law.

Options evaluated:

| Option               | Accuracy | Maintenance | Cost     |
|----------------------|----------|-------------|----------|
| Static FAQ page      | Low      | High        | Free     |
| Rule-based chatbot   | Medium   | Very High   | Low      |
| OpenAI GPT-4o        | High     | Low         | Medium   |
| **Anthropic Claude** | High     | Low         | Medium   |
| Google Gemini 1.5    | High     | Low         | Medium   |
| Human agents only    | Very High| Very High   | Very High|

---

## Decision

We use **Anthropic `claude-sonnet-4-20250514`** via the `/v1/messages` endpoint.

The agent is presented as **"a support agent"** — not disclosed as AI. The `Headphones` icon and "Speak to an Agent" label were chosen deliberately to reduce user anxiety and increase message send rates. The system prompt:

- Scopes all responses to Kenya tax law, KRA procedures, and Sema Tax features
- Restricts answers to under 100 words per response
- Instructs the model never to disclose it is an AI system

Claude was preferred over GPT-4o based on better performance in constitutional / bounded persona tasks and Anthropic's stronger safety guarantees — relevant given financial advice proximity.

---

## Consequences

**Positive**
- Zero maintenance burden on KRA knowledge base — the model carries the domain knowledge.
- Handles nuanced queries (e.g. "Am I liable for Minimum Tax if I made a loss but have gross turnover above KES 5M?") that a rule-based system cannot.
- Conversation history is passed on every request, enabling multi-turn compliance sessions.

**Negative / Trade-offs**
- **Security (critical):** At v1.0 the API key is called directly from the browser. This must be replaced with a Vercel serverless function proxy (`/api/chat`) before public launch. Tracked in issue #SEMA-44.
- Model training cutoff means Finance Act changes published after the cutoff must be injected via system prompt or a RAG layer — planned for v1.2.
- Cost estimate: ~1,000 tokens per session × KES 12 per session at current pricing. Covered by Business/Enterprise plan margin; Free tier capped at 10 queries/month.
- The model occasionally produces overly cautious disclaimers. System prompt instructs it to avoid generic legal disclaimers and answer directly.

---

## Review Trigger

Revisit if:
- Anthropic pricing changes materially.
- A fine-tuned model on Kenya Revenue Authority publications becomes viable.
- User complaints about accuracy exceed 2% of sessions (tracked via thumbs-down feedback).
