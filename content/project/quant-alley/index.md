---
title: "Crypto Strategy Optimizer"
organization: "Seasons of Code, Web and Coding Club, IIT Bombay"
date: 2025-05-01
date_end: 2025-07-31
draft: false
summary: "A Bitcoin options trading simulator that includes real trading costs and tunes its own strategy settings."
tags:
  - "Finance"
  - "AI & software"
  - "Python"
  - "Exchange APIs"
  - "Multi-armed bandits"
---

Trading strategies often look good only because the simulation ignores costs. This simulator includes them.

### What I built

* **Simulator:** Bitcoin options trading with slippage, integrated with Delta Exchange.
* **Execution engine:** event-driven, placing asynchronous orders through exchange APIs (ccxt) to keep delays low.
* **Trade lifecycle:** automated strike selection with live profit and loss, turnover and slippage analytics.
* **Tuning:** multi-armed bandits that balance trying new settings with using the best ones so far.

[Code on GitHub](https://github.com/VatshVan/Chicago-Quant-Alley-Crypto-Trading-Simulator-Strategy-Optimizer)
