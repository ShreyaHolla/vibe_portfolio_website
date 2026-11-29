---
title: DocSense
summary: An AI document-intelligence prototype that turns stored documents into something you can search, summarise and ask questions about, with answers grounded in the source. Finalist at the Synchronoss Hackathon Jam 2026.
kind: Hackathon
status: Prototype
period: "2026"
role: Project team member
platform: SyncDrive (cross-platform prototype)
stack: [Swift, SwiftUI, OCR, LLM summarisation, Grounded Q&A]
outcome: Reached the final round (finalist among 37 teams).
tone: "#4c1d95"
order: 3
featured: true
---

## Context

Storing documents is easy; finding or understanding what's inside them is not. DocSense closes that gap with **summaries, key facts, search by document type, and question answering grounded in the source document**.

I worked on the prototype and its demo as part of the project team.

## Architecture

A **hybrid pipeline** combines on-device work with remote analysis:

```text
Document ─▶ Local checks & extraction ─▶ Remote document analysis
                    │                              │
                    ▼                              ▼
            Local cache  ◀──────────── summaries, key facts, type
                    │
                    ▼
     Search · Grounded Q&A (with source attribution)
       └─ falls back to locally available text if the
          remote service is unavailable
```

- Results are **cached locally and made searchable**.
- Question answering can **fall back to local text** when the remote service is unavailable.
- The feature is **inactive unless enabled**, so it can't affect existing flows by default.

## Key decisions

- **Hybrid local and remote processing** balanced model capability with offline resilience, at the cost of a network and data-handling boundary.
- **Local format preparation** broadened the range of documents covered, at the cost of device processing time and complexity.
- **Grounded answers with source attribution and a clear "not found" path** reduced unsupported answers, even though it sometimes means declining to answer.
- **Local caching with best-effort metadata updates** kept results usable during sync issues, while needing care around freshness and consistency.
- **A gated, inactive-by-default integration** reduced risk to existing flows, while requiring rollout configuration and validation.

## Results

A working cross-platform prototype with document analysis, search, grounded Q&A and filing suggestions. The project reached the **final round of the Synchronoss Hackathon Jam 2026**, as a finalist among 37 teams.
