---
title: Liaisa
summary: The AI liaison between a small business and its customers. Every enquiry answered, every quote the owner's to approve. Built for the GoDaddy Inclusive Innovation Hackathon 2026.
kind: Hackathon
status: Shipped
period: Nov 2026
role: Builder
platform: Web · Node.js
stack: [Node.js, Express, Claude API, EJS, zod]
outcome: Live at liaisa.co.in with a demo business anyone can try.
links:
  - { label: Live app, href: https://liaisa.co.in }
  - { label: Try the demo enquiry, href: https://liaisa.co.in/b/mehfil-kitchen/enquire }
  - { label: GitHub, href: https://github.com/ShreyaHolla/liaisa }
order: 1
featured: true
---

## Context

Small businesses lose customers when enquiries sit unanswered or quotes go cold. Liaisa sits between the business and its customers: it takes the enquiry, works out what's needed, drafts a quote, and the owner approves it in one tap.

## How it works

1. **A customer describes what they need** in their own words, on a link or QR code the business shares.
2. **Liaisa (Claude) asks only what's missing**: at most two questions, at most four AI requests per enquiry.
3. **The server calculates the quote.** The AI never writes a price. A pure pricing function applies the owner's price list, minimums, weekend surcharge, travel fee, discount and tax.
4. **The owner approves in one tap**, from an approvals inbox or a signed one-tap email link.
5. **The quote goes out by WhatsApp or email**, and the customer accepts, asks a question or declines on a simple quote page.
6. **Quotes don't go cold.** Liaisa flags quotes with no reply and drafts the reminder for the owner to send.
7. **Client Finder** suggests past customers to reconnect with and uses Claude's web search to find new leads, each with a source link.

## Architecture

```text
Customer ──▶ Liaisa agent (Claude + 2 tools)
               │ requirements
               ▼
            Pricing engine (pure function, server-side)
               │ draft quote
               ▼
            Owner approval (one tap) ──▶ WhatsApp / email ──▶ Quote page
                                                              │
                                                              ▼
                                              Follow-ups & Client Finder
```

## Key decisions

- **Claude extracts and asks, the server prices, a human approves.** The agent has two tools (`calculate_estimate`, `finish_intake`), and the server recomputes every estimate rather than trusting model totals.
- **Guardrails are code, not prompts:** request caps per enquiry and per day, a global daily AI cap, link and currency stripping in drafted messages, a 7-day no-repeat contact rule and validated structured output.
- **Mock first, real AI last.** Every AI path has a deterministic mock, so the full test suite runs offline at no cost.
- **Multi-business by design.** Each business has its own login, prices, enquiries and share link, and tests check that one owner can never read another's data.
- **Visible AI.** Every AI-written element carries a ✦ marker, so owners and customers can tell what the model wrote.

## Testing & delivery

- Full test suite runs against the mock AI; the pricing engine has 100% branch coverage.
- A separate live eval measures the agent against the real model, including cost per enquiry.
- Strict Content Security Policy with no inline scripts or styles.

> **TODO (Shreya):** add the hackathon result, if any, and a screenshot or two.
