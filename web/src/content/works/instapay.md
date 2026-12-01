---
title: InstaPay
banner: /works/instapay/banner.jpg
year: 2023
role: Software Developer · JJ4tech
tags: [C#, .NET, Microsserviços, ISO 20022, Kubernetes]
link: https://jj4tech.com/
---

A JJ4tech é formada pelo time que construiu a rede do **PIX** no Brasil e leva essa experiência para os Estados Unidos. O InstaPay é a sua infraestrutura de pagamentos instantâneos: ele conecta bancos e cooperativas de crédito americanos ao **FedNow**, o sistema de pagamentos em tempo real do Federal Reserve, para que essas instituições ofereçam transferências que caem em segundos, a qualquer hora.

## O que eu fiz

Fui um dos responsáveis pelo desenvolvimento da plataforma. Ela foi construída como um conjunto de **microsserviços em C# / .NET** seguindo **Domain-Driven Design**, em que cada contexto (recebimento de mensagens, validação, liquidação, notificação das instituições) evolui de forma independente. Trabalhei na modelagem desses domínios e na comunicação entre eles com **MassTransit**, **RabbitMQ** e o padrão Mediator, e na integração com o **IBM MQ**, a fila usada no ecossistema financeiro americano.

Uma parte importante do trabalho foi lidar com o padrão **ISO 20022**, o formato de mensagens exigido pelo FedNow: interpretar, validar e gerar essas mensagens corretamente é o que garante que um pagamento seja aceito pelo Fed. Como pagamento instantâneo não tolera lentidão, também trabalhei com processamento concorrente usando multithreading, com os serviços empacotados em **Docker** e orquestrados em **Kubernetes** na **AWS**.

Além do núcleo da plataforma, desenvolvi APIs para integrar os sistemas das instituições financeiras e uma prova de conceito de app mobile em **Flutter** com **Firebase**, para demonstrar a experiência do cliente final.

**Stack:** C# · .NET · Angular · Entity Framework · SQL Server · MassTransit · RabbitMQ · IBM MQ · Docker · Kubernetes · AWS
