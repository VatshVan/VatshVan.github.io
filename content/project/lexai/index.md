---
title: "LexAI: Legal Drafting Platform"
organization: "AIC x Anthropic Claude Hackathon, top 10 at IIT Bombay"
date: 2026-05-01
date_end: 2026-05-31
draft: false
summary: "Reads scanned case files, finds the relevant evidence and drafts legal documents, checking each claim for contradictions."
tags:
  - "AI & software"
  - "Claude"
  - "Django"
  - "RAG"
  - "OCR"
---

Legal drafting means reading piles of scanned documents. LexAI reads them, makes them searchable, and drafts from what they actually say.

### What I built

* **Backend:** Django REST with Celery and Redis. It reads police reports (FIRs) and affidavits using OCR and indexes them for search.
* **AI router:** classifies each legal query and sends it to a research, summary or drafting agent running on Claude.
* **Grounded answers:** retrieval with ChromaDB and Voyage AI, with each claim checked for contradictions.

[Code on GitHub](https://github.com/VatshVan/LexAI)
