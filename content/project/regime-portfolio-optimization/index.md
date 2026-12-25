---
title: "Regime-Aware Portfolio Optimization"
organization: "Summer of Quant, Quant Club, IIT Bombay"
date: 2026-06-01
date_end: 2026-07-31
draft: false
summary: "A portfolio optimizer that detects shifts in market conditions across 503 stocks and adapts its allocation."
tags:
  - "Finance"
  - "Machine learning"
  - "Hidden Markov models"
  - "Random Forest"
---

A portfolio that suits a calm market can do badly in a volatile one. This optimizer detects which kind of market it is in and adjusts.

### What I built

* **Regime detection:** hidden Markov models and Random Forest that let the portfolio adapt to shifting markets.
* **Trade labels:** key market events detected with CUSUM and outcomes scored with the Triple Barrier method.
* **Features:** more than 250 predictors from price, volatility, momentum, volume and macroeconomic data.
* **Leakage control:** purged 5-fold cross-validation, embargoes and bootstrapping across 503 stocks, so the model never sees the future.
* **Scale:** 1.14 million event labels and more than 7 GB of features, processed in chunks. Numba kernels run 500,000 bootstrap draws in 43 seconds.

[Code on GitHub](https://github.com/VatshVan/Regime-Aware-Portfolio-Optimization)
