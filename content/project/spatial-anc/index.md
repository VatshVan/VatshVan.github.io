---
title: "Spatial Active Noise Control"
organization: "ME791 course project, guided by Prof. Sripriya Ramamoorthy, IIT Bombay"
date: 2026-03-01
date_end: 2026-05-31
draft: false
summary: "Virtual microphones for noise cancellation: a neural network estimates the sound at a spot where no microphone can go."
tags:
  - "Machine learning"
  - "Acoustics"
  - "ObsTasNet"
  - "Signal processing"
---

Noise cancellation works best with a microphone at the listener's ear, which is rarely practical. This system estimates the sound there from microphones placed further away.

### What I built

* **Virtual microphones:** sound pressure at the target point is estimated from just 4 remote microphones.
* **Model:** an ObsTasNet neural network trained on 400 simulated sound scenes.

### Result

The network ran 12.6 times faster than the standard analytical method (kernel interpolation) at estimating virtual microphone pressure.
