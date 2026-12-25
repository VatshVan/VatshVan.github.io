---
title: "Neural Suspension Controller"
organization: "ME444 course project, guided by Prof. Seshu Pasumarthy, IIT Bombay"
date: 2026-03-01
date_end: 2026-04-30
draft: false
summary: "Keeps a vehicle steady over rough ground, with a slow optimizer distilled into a tiny neural network that can run in real time."
tags:
  - "Robotics & control"
  - "Machine learning"
  - "Optimal control"
  - "OSQP"
  - "EKF"
---

An optimal controller can plan ahead to keep a vehicle level, but the maths is slow. This project trains a very small neural network to copy it.

### What I built

* **Stabilizer:** a hybrid of AI and optimal control for a suspension with six degrees of freedom, using OSQP and an extended Kalman filter.
* **Distillation:** a 40-step optimizer compressed into a 4,736-parameter neural network trained on 20,000 expert runs.

### Result

It beat a tuned MIMO PID controller in 3 simulated scenarios, cutting peak angular velocity (wobble) by up to 3 times.

[Code on GitHub](https://github.com/VatshVan/spatial_mpc_control)
