---
title: Locked Folder SDK
summary: Decoupled the Private Folder feature from a monolithic cloud app and shipped it as an independently versioned SDK, now powering Verizon Protect.
kind: Professional
status: Shipped
period: Mar 2023 – Present
role: iOS Developer, Synchronoss
platform: iOS · Verizon Protect
stack: [Swift, SwiftUI, SPM, MVVM-C, Swift Concurrency]
outcome: Contributed to a $1.2M incremental revenue milestone. Recognised with the SyncXcellence Award.
order: 1
featured: true
---

## Context

Locked Folder (Private Folder) lived inside a large, monolithic cloud app. The goal was to make the same capability available inside a different product, Verizon Protect, as a standalone SDK.

## What I did

- Fully decoupled Private Folder from the cloud app and delivered it as an **independently versionable SDK** distributed via Swift Package Manager.
- Gave the SDK **its own UX layer**, so a host app can present the full feature without re-implementing screens.
- Delivered **custom provisioning and authentication** so the SDK could work inside a host app with its own account model.
- Integrated the SDK into the **Verizon Protect** iOS app.

## Architecture

A simplified view of how the pieces fit together:

```text
┌──────────────────────────┐        ┌──────────────────────────┐
│   Verizon Protect (host) │        │   Cloud app (original)   │
└────────────┬─────────────┘        └────────────┬─────────────┘
             │  public SDK API (SPM package)      │
             ▼                                    ▼
┌─────────────────────────────────────────────────────────────┐
│                    Locked Folder SDK                        │
│  UX layer (SwiftUI, MVVM-C)  ·  Provisioning & auth  ·  Data │
└─────────────────────────────────────────────────────────────┘
```

> **TODO (Shreya):** add the real module boundaries, how the host app injects dependencies, and how the SDK is versioned and released.

## Key decisions

> **TODO (Shreya):** 2–4 decisions with the trade-off behind each. For example: why SPM over other distribution options, how you drew the line between SDK and host responsibilities, how auth is handed over from the host.

## Results

- Integration into Verizon Protect generated **$1.2M in incremental revenue**.
- Recognised with the **SyncXcellence Award** for the SDK and the provisioning and authentication work.
