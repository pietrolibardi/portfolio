---
title: InstaPay
banner: /works/instapay/banner.jpg
year: 2023
role: Software Developer · JJ4tech
tags: [C#, .NET, Microservices, ISO 20022, Kubernetes]
link: https://jj4tech.com/
---

JJ4tech is built by the team behind Brazil's **PIX** network and brings that experience to the United States. InstaPay is its instant payments infrastructure: it connects U.S. banks and credit unions to **FedNow**, the Federal Reserve's real-time payments service, so these institutions can offer transfers that settle in seconds, at any time.

## What I did

I was one of the developers responsible for building the platform. It was designed as a set of **C# / .NET microservices** following **Domain-Driven Design**, where each context (message intake, validation, settlement, notifying institutions) evolves independently. I worked on modeling those domains and on the communication between them with **MassTransit**, **RabbitMQ** and the Mediator pattern, and on the integration with **IBM MQ**, the queue used across the U.S. financial ecosystem.

A big part of the job was the **ISO 20022** standard, the message format FedNow requires: parsing, validating and producing those messages correctly is what gets a payment accepted by the Fed. Since instant payments can't afford to be slow, I also worked on concurrent processing with multithreading, with services packaged in **Docker** and orchestrated on **Kubernetes** on **AWS**.

Beyond the platform core, I built APIs to integrate the financial institutions' systems and a mobile proof of concept in **Flutter** with **Firebase** to showcase the end-customer experience.

**Stack:** C# · .NET · Angular · Entity Framework · SQL Server · MassTransit · RabbitMQ · IBM MQ · Docker · Kubernetes · AWS
