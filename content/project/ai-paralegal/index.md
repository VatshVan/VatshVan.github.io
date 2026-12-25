---
title: "AI Paralegal: a law graph that tracks change over time"
organization: "HackNation, ranked 4th at IIT Bombay"
date: 2026-10-01
date_end: 2026-10-31
draft: false
summary: "Turns legal documents into rules a computer can check, and answers which rules apply at a given address without calling an AI model."
tags:
  - "AI & software"
  - "Claude"
  - "Knowledge graph"
  - "AI agents"
---

Laws change, and the answer to a legal question depends on the date as well as the place. This system stores both, so it can answer from checked rules instead of asking an AI model each time.

### What I built

* **Rule extraction:** a Claude-based extractor and an automatic verifier turned 87 legal documents into 170 machine-checkable rules.
* **Time-aware graph:** a bitemporal knowledge graph answered 500 address-level queries with zero AI model calls.
* **Change detection:** SHA-256 fingerprints spot when a law changes, and an AI critic agent audits every decision.
