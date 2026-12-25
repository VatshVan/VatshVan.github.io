---
title: "Review Sentiment with Deep Learning"
organization: "Deep Learning Bootcamp, Analytics Club, IIT Bombay"
date: 2025-10-01
date_end: 2025-11-30
draft: false
summary: "Neural networks that read 50,000 reviews and tell whether each one is positive or negative."
tags:
  - "Machine learning"
  - "NLP"
  - "PyTorch"
  - "LSTM"
---

### What I built

* **Pipeline:** end-to-end text processing for 50,000 reviews, with a 20,000-word vocabulary and sequences up to 200 long.
* **Models:** LSTM, BiLSTM and ensemble models.
* **Training:** a GPU-accelerated PyTorch pipeline with mini-batches, gradient clipping and checkpoints.

### Result

88.38% accuracy and an F1 score of 0.8825 on a test set of 5,000 reviews.

[Code on GitHub](https://github.com/VatshVan/Natural-Language-Processing)
