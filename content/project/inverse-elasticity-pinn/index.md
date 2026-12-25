---
title: "Stiffness Maps from Sparse Measurements"
organization: "ME218 course project, guided by Prof. Sripriya Ramamoorthy, IIT Bombay"
date: 2026-03-01
date_end: 2026-04-30
draft: false
summary: "A physics-informed neural network that maps how stiff a 3D-printed part is at every point, from only 8 camera measurements."
tags:
  - "Machine learning"
  - "Physics-informed neural networks"
  - "Solid mechanics"
---

You can't see how stiff a 3D-printed part is on the inside. This network infers it from a few camera measurements plus the laws of physics.

### What I built

* **Model:** a physics-informed neural network (PINN) that maps the stiffness (Young's modulus) of 3 printed lattices.
* **Data and physics:** 8 camera-measured points (digital image correlation) combined with more than 10,000 sample points that enforce the equations of solid mechanics.
* **Training:** 7 objectives balanced at once to rebuild full displacement, stress, strain and stiffness maps.

[Project page](https://vatshvan.github.io/Inverse-Elasticity-PINN/) and [code on GitHub](https://github.com/VatshVan/Inverse-Elasticity-PINN)
