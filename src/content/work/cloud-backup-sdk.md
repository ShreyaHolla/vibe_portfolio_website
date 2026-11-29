---
title: Backup Content SDK for My Verizon
summary: Extracted the Backup Content feature from the Verizon Cloud app into a reusable SDK so it could ship inside the My Verizon app.
kind: Professional
status: Shipped
period: Oct 2024 – Present
role: iOS Developer, Synchronoss
platform: iOS · My Verizon (App Store)
stack: [Swift, Combine, MVVM, SPM]
order: 2
featured: true
---

## Context

The Backup Content feature was part of the core Verizon Cloud app. Bringing it into the My Verizon app meant it had to stand on its own.

## What I did

- Decoupled Backup Content from the core Verizon Cloud app into a **reusable SDK**, enabling integration into **My Verizon**.
- Designed a **modular MVVM architecture with Combine** for reactive data binding, keeping state consistent across backup workflows.

## Architecture

```text
My Verizon app ──▶ Backup SDK public API
                     ├─ Views (SwiftUI)
                     ├─ ViewModels ◀── Combine publishers ──┐
                     └─ Backup services / data layer ───────┘
```

> **TODO (Shreya):** add how backup state is modelled, how long-running backup work is handled, and how the SDK talks to the host app.

## Results

> **TODO (Shreya):** add any outcome you can share (adoption, release, stability, reuse).
