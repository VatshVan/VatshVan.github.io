---
title: "Option-Implied Return Forecasting"
organization: "IE612 course project, guided by Prof. Surya M. R. Kurada, IIT Bombay"
date: 2026-09-01
date_end: 2026-10-31
draft: false
summary: "Tests whether option prices help forecast the full range of the next day's S&P 500 returns, using 14 years of data."
tags:
  - "Machine learning"
  - "Finance"
  - "PyTorch"
  - "Hidden Markov models"
  - "GARCH"
---

Option prices reflect what traders expect from the market. This project asks whether that information improves a forecast of tomorrow's return, including how uncertain the forecast is.

### What I built

* **Features:** 11 risk measures, including implied and realized volatility and skew, from 14 years (2010 to 2023) of S&P 500 options data.
* **Models:** PyTorch models that forecast the full daily return distribution, compared with hidden Markov regime models and GARCH baselines.
* **Testing:** leakage-safe walk-forward testing over more than 3,500 trading days, with Diebold-Mariano and bootstrap tests.

### Result

On the validation period, adding option data improved risk forecasts over history-only and GJR-GARCH models (p ≤ 0.02). The repository also reports the later test period, where the gains were smaller.

[Code and full results on GitHub](https://github.com/VatshVan/option-regimes)
