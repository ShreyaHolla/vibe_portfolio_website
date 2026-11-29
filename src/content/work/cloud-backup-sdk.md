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
My Verizon app (host) ──▶ Backup SDK public API
  account offers,          ├─ Views (SwiftUI)
  provisioning             ├─ ViewModels ◀── Combine publishers ──┐
                           └─ Backup execution & status ──────────┘
```

- Integrated backup into an **existing host-app experience** to reach users who had not yet started backing up.
- Kept **account-offer and provisioning decisions in the host app**, with **backup execution and status handled through the SDK**.
- Tested both **first-time and subsequent/background backups**, tracking runtime and device-resource behaviour.

## Outcome

Backup became available through another customer-facing surface, reusing an existing cloud capability instead of rebuilding it.
