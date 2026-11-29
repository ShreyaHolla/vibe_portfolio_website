---
title: Age Verification Compliance
summary: Shipped Apple's DeclaredAgeRange compliance APIs into Verizon Cloud's onboarding flow with zero disruption, behind feature flags.
kind: Professional
status: Shipped
period: Dec 2025 – Present
role: iOS Developer, Synchronoss
platform: iOS · Verizon Cloud (App Store)
stack: [Swift, async/await, Clean Architecture, Feature flags]
outcome: Rolled out into onboarding with zero disruption to existing users.
order: 3
featured: true
---

## Context

New age-assurance requirements meant Verizon Cloud's onboarding had to check a user's declared age range using Apple's DeclaredAgeRange APIs, without breaking the flow for millions of existing users.

## What I did

- Shipped **DeclaredAgeRange compliance APIs** into Verizon Cloud's onboarding flow with **zero disruption**.
- Gated the rollout behind **feature flags** so it could be enabled gradually and switched off safely.
- Built an **async/await-based verification service layer** that the onboarding flow calls.
- Applied **Clean Architecture** with separate domain, data and presentation layers, isolating compliance logic so future regulatory changes stay contained.

## Architecture

```text
Onboarding (presentation)
        │
        ▼
AgeVerification use case (domain)   ◀── feature flag
        │
        ▼
Verification service (data, async/await) ──▶ DeclaredAgeRange API
```

## Rollout and edge cases

- A **remotely controlled feature gate** plus an **effective-date eligibility rule** kept the new verification flow separate from the existing experience.
- The release was **rolled out progressively** rather than switched on for everyone at once.
- The flow distinguishes **age bands and parental-consent states**. Unknown or unavailable age responses follow a defined **non-blocking fallback**, and verification state isn't assumed to carry over to another device.
- **Significant app changes** can require a fresh verification or consent check.
