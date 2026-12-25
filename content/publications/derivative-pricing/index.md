---
title: "Mathematics of Derivative Pricing: Theory and Computational Implementation"
publication: "SSRN preprint 6439720"
date: 2025-07-15
draft: false
summary: "A report on how forwards, futures and options are priced, from the underlying probability theory to working Python code."
ssrn_id: "6439720"
url_ssrn: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6439720"
author_ssrn: "https://papers.ssrn.com/sol3/cf_dev/AbsByAuth.cfm?per_id=10485196"
orcid: "0009-0001-7236-8213"
url_pdf: "https://drive.google.com/file/d/1f_SgJi7vGpL9-7TIhU96r7zdb4itlnQH/view?usp=sharing"
tags:
  - "Finance"
  - "Black-Scholes"
  - "Stochastic calculus"
  - "Python"
---

This report grew out of a Summer of Science project with the Maths & Physics Club at IIT Bombay. It covers financial markets, forwards, futures and options, then builds up to the Black-Scholes model and the sensitivities traders call the Greeks. The code is [on GitHub](https://github.com/VatshVan/Mathematics_Of_Pricing_Derivatives).

### The core idea

Assume a stock price \(S_t\) follows geometric Brownian motion:

$$ dS_t = \mu S_t\, dt + \sigma S_t\, dW_t $$

Itô's lemma then gives the change in the value \(V(S_t, t)\) of an option on that stock:

$$ dV = \left( \frac{\partial V}{\partial t} + \mu S \frac{\partial V}{\partial S} + \frac{1}{2}\sigma^2 S^2 \frac{\partial^2 V}{\partial S^2} \right) dt + \sigma S \frac{\partial V}{\partial S}\, dW_t $$

Holding the option and selling \(\Delta = \partial V / \partial S\) shares cancels the random term. With no risk left, the position must earn the risk-free rate \(r\), which gives the Black-Scholes equation:

$$ \frac{\partial V}{\partial t} + r S \frac{\partial V}{\partial S} + \frac{1}{2}\sigma^2 S^2 \frac{\partial^2 V}{\partial S^2} - rV = 0 $$
