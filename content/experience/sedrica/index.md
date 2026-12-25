---
title: "Team Manager"
organization: "SeDriCa self-driving car team, UMIC, IIT Bombay"
company: "SeDriCa self-driving car team, UMIC, IIT Bombay"
location: "Mumbai, India"
date: 2025-09-01
date_end: "present"
draft: false
summary: "I build the controls for our full-scale self-driving buggy and manage the 30+ member team and its annual budget of over INR 4 million. On 20 December 2026 the buggy drove 5.1 km of campus roads under software control."
tags:
  - "C++17"
  - "CUDA"
  - "Jetson"
  - "MPPI"
  - "LiDAR"
  - "CARLA"
  - "Sensor fusion"
---

SeDriCa is a student team of more than 30 people working towards India's first Level 5 self-driving car, built for Indian roads. It is part of the Unmesh Mashruwala Innovation Cell (UMIC), guided by Prof. Archak Mittal.

### Autonomous buggy (full-scale vehicle)

* **5.1 km by itself:** on 20 December 2026 the buggy covered 5.1 km of open campus roads under software control, in ten drives by day and night, with a safety driver on board.
* **Planner and controller:** designed in C++17 using MPPI, a method that simulates thousands of possible moves and blends the best ones. It now plans the buggy's local path directly.
* **On the GPU:** moved the 2,048 simulated paths to CUDA. Planning took 12.9 ms (median) on a Jetson Orin with zero missed deadlines at 20 Hz, and takes 6.6 ms (median) on the Jetson Thor it drives with now.
* **Terrain map:** built a GPU elevation map that fuses 3 LiDARs in 0.3 ms per scan, so the planner can take kerbs and uneven ground into account.
* **Simulation tests:** automated 116 CARLA runs, showing up to 58% lower path error than the standard controller.
* **First self-driven run:** more than 370 m at under 5 cm tracking error.
* **Localization:** built a sensor fusion filter (EKF) that combines RTK GPS and IMU to track position and heading live.

![The buggy driving close to parked vehicles on its left, with its planned path in white](parked.jpg "Planning past a line of parked vehicles. The white strip is the path the buggy planned.")

I'm currently working on calmer steering and on how the buggy should wait for people. Both are still being tested in simulation.

### RoboRacer (1/10-scale race car)

* Built a C++ runtime for an AI-powered (GRU) predictive controller running at 100 Hz on the car.
* Attended IFAC World Congress 2026 in Busan and raced in its RoboRacer Grand Prix autonomous competition.

![A small four-wheeled car with its electronics exposed and an orange-topped LiDAR at the front](race-car.jpg "Our 1/10-scale car.")

![Two small autonomous cars on a track marked out with flexible pipes](busan-track.jpg "The RoboRacer track in Busan, 2026.")

### Team Manager (since April 2026)

* Manage the team's annual budget of over INR 4 million.
* Keep 30+ technical and non-technical members aligned on goals and deadlines.
* Mentor members and prepare the team for national and international contests.
