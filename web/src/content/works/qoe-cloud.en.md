---
title: QoE-aware container scheduling
year: 2020 – 2021
role: Undergraduate Student Researcher · WiNet / UFMG
tags: [Research, Kubernetes, Cloud computing, QoE, Video streaming]
link: https://ieeexplore.ieee.org/document/9463920
linkLabel: Read the paper on IEEE Xplore
---

From 2020 to 2021 I was an undergraduate research fellow at UFMG's **Wireless Networks Lab (WiNet)**, in a research line on cloud management driven by **Quality of Experience (QoE)**, meaning what users actually perceive rather than infrastructure (QoS) metrics alone.

## The research

Cloud providers usually define their Service Level Objectives (SLOs) with QoS metrics such as CPU, memory and latency, which say little about what users actually experience. The lab's proposal was a **Kubernetes scheduler extension** with **resource rescheduling** that brings QoE metrics directly into SLOs.

As a proof of concept, the architecture was evaluated with the QoE metric from the **ITU-T P.1203** standard, on **video streaming** services co-located with other services in the same cluster.

The result was published at the **IFIP/IEEE International Symposium on Integrated Network Management (IM 2021)** as **"QoE-Aware Container Scheduler for Co-located Cloud Environments"**, by Marcos Carvalho and Daniel F. Macedo. The scheduler improved average QoE by **50%** over other schedulers, resource rescheduling raised average QoE by **135%**, and the architecture eliminated over-provisioning altogether.

## What I did

My role at the lab was supporting research in this line. I did literature reviews on container orchestration, cloud resource management and quality-of-experience metrics, helped model the behavior of the services used in tests, analyzed performance metrics and supported preparing and running experiments. It was my first experience with scientific research and with cloud infrastructure at scale.

**Areas:** cloud computing · Kubernetes · QoE · video streaming · performance analysis
