---
title: "Wildlife Hotspot Detector"
organization: "DS203 course project, guided by Prof. Vinay Kulkarni, IIT Bombay"
date: 2025-10-01
date_end: 2025-11-30
draft: false
summary: "Finds animals in cluttered images, where most of the picture is background and examples are rare."
tags:
  - "Machine learning"
  - "XGBoost"
  - "Active learning"
  - "Feature engineering"
---

Most of a wildlife photo is background, so a detector sees few examples of what it needs to find.

### What I built

* **Features:** texture and colour descriptors (HOG, GLCM, LAB) that separate wildlife from background.
* **Selection:** more than 750 features ranked with Random Forest.
* **Rare examples:** an active learning pipeline with SMOTE class balancing.

### Result

A tuned XGBoost classifier reached an F1 score of 0.85 on highly imbalanced data.

[Code on GitHub](https://github.com/VatshVan/Wildlife-Hotspot-Detector)
