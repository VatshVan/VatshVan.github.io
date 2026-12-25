---
title: "Computational Many-Body Physics"
organization: "Maths & Physics Club, IIT Bombay"
date: 2025-12-01
date_end: 2026-01-31
draft: false
summary: "Simulations of magnets and percolation that find the point where a material suddenly changes state."
tags:
  - "Machine learning"
  - "Monte Carlo"
  - "Cython"
  - "PCA"
---

Heat a magnet and at one exact temperature it stops being magnetic. This project finds such points by simulation.

### What I built

* **Ising model:** Monte Carlo simulation of a 2D magnet, with Swendsen-Wang updates to keep it fast near the transition.
* **Machine learning:** unsupervised learning (PCA) on the spin states to detect the phase transition.
* **Percolation:** the Hoshen-Kopelman algorithm for labelling clusters in linear time, used to find the critical values.
* **Speed and error bars:** Cython for throughput, and binning analysis for the standard errors.

[Code on GitHub](https://github.com/VatshVan/Computational-Physics-Projects-2025)
