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

The SDK is built in three separate layers, combined and shipped to the customer as one package:

1. **Headless core (data layer):** the business logic, authentication, security configuration and content flows, with no UI.
2. **Customisable UX layer:** ready-made screens on top of the core, available in two UI framework options and open to customer branding.
3. **Host application:** the customer's app, which supplies presentation callbacks and integration configuration.

```text
┌───────────────────────────────────────────────┐
│        Host application (e.g. Verizon Protect) │
│   presentation callbacks · integration config  │
└───────────────┬───────────────────────────────┘
                │  small public interface
┌───────────────▼───────────────────────────────┐
│  Customisable UX layer  (two UI framework     │
│  options, brandable; optional)                │
├───────────────────────────────────────────────┤
│  Headless core: data, auth, security config,  │
│  content flows  (dependency-injected parts)   │
└───────────────┬───────────────────────────────┘
                │  client-specific adapter
┌───────────────▼───────────────────────────────┐
│        Shared secure-content platform          │
└───────────────────────────────────────────────┘
```

- Built a **client-specific SDK layer over a reusable secure-content platform**, keeping authentication, security configuration and content-flow implementation behind a small public interface.
- The host app supplies **presentation callbacks and integration configuration**; internal components are assembled behind **dependency-injection boundaries**.
- Releases were packaged with a **sample host app and integration materials** for downstream testing.

## Key decisions

- **Two UX frameworks instead of one**, so customers on different UI stacks could adopt the SDK without friction.
- **Headless core, UX and host kept separate**, so each client gets exactly what it needs: clients with their own UI use the headless SDK directly, others use our UX as-is, and others use a customised version of it.
- **Reuse the shared secure-content platform** through a thin client-specific adapter, instead of re-implementing it.
- **A narrow public API with dependency injection inside**, so host integration stays simple and internals can change freely.

## Trade-offs

- **Two UX frameworks:** more customers can adopt the SDK, but every UI change is built, tested and shipped twice, and the two versions can drift apart.
- **Separate headless, UX and host layers:** each client takes only what it needs, but the public API is larger and there are three setups to test and document (headless, our UX, customised UX).
- **Customisable UX:** customers can match their brand without forking, but every customisation point becomes API that has to stay supported.
- **Narrow public API:** integration stays simple and internals are protected, but any public API change is compatibility-sensitive and needs careful versioning.

## Results

- Integration into Verizon Protect generated **$1.2M in incremental revenue**.
- Recognised with the **SyncXcellence Award** for the SDK and the provisioning and authentication work.
