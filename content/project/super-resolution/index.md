---
title: "Single Image Super Resolution"
organization: "ME228 course project, guided by Prof. Neeraj Kumbhakarna, IIT Bombay"
date: 2026-03-01
date_end: 2026-04-30
draft: false
summary: "Deep-learning models that sharpen low-resolution photos and satellite images."
tags:
  - "Machine learning"
  - "PyTorch"
  - "Computer vision"
  - "Satellite imagery"
---

Super resolution rebuilds a sharp image from a small, blurry one.

### What I built

* **Upscaler:** an EDSR network with 32 residual blocks in PyTorch, with mixed precision for faster training.
* **Satellite model:** an SRCNN model applied to Sen2Venus satellite imagery.

### Result

* EDSR reached 34.84 dB PSNR and 0.939 SSIM on the DIV2K benchmark after 290,000 iterations.
* SRCNN reached 37.47 dB PSNR on Sen2Venus.

[Code on GitHub](https://github.com/VatshVan/EDSR-Networks)
