---
title: "Fine-Tuning BERT and GPT-2"
organization: "Learners' Space, Career Cell, IIT Bombay"
date: 2025-07-01
date_end: 2025-07-31
draft: false
summary: "Two language models adapted to new tasks: one judges film reviews, the other writes text."
tags:
  - "Machine learning"
  - "NLP"
  - "Hugging Face"
  - "PyTorch"
---

### What I built

* **BERT:** fine-tuned for sentiment classification on 25,000 IMDb reviews.
* **GPT-2:** fine-tuned on the WikiText-2 corpus for text generation.
* **Demo:** a Gradio interface for trying the fine-tuned model live.
* **Training:** AdamW with dynamic truncation and padding for efficient batches.
