---
title: Escalonamento de contêineres orientado a QoE
year: 2020 – 2021
role: Pesquisador de iniciação científica · WiNet / UFMG
tags: [Pesquisa, Kubernetes, Computação em nuvem, QoE, Streaming de vídeo]
link: https://ieeexplore.ieee.org/document/9463920
linkLabel: Ler o artigo no IEEE Xplore
---

Entre 2020 e 2021 fui bolsista de iniciação científica no **Wireless Networks Lab (WiNet)** da UFMG, numa linha de pesquisa sobre gerenciamento de nuvem guiado pela **qualidade de experiência (QoE)**, ou seja, pelo que o usuário de fato percebe, e não só por métricas de infraestrutura (QoS).

## A pesquisa

Provedores de nuvem costumam definir seus objetivos de nível de serviço (SLOs) com métricas de QoS, como CPU, memória e latência, que pouco dizem sobre a experiência real de quem usa o serviço. A proposta do laboratório foi uma **extensão do escalonador do Kubernetes** com **reescalonamento de recursos** que incorpora métricas de QoE diretamente nos SLOs.

Como prova de conceito, a arquitetura foi avaliada com a métrica de QoE do padrão **ITU-T P.1203**, em serviços de **streaming de vídeo** rodando lado a lado com outros serviços no mesmo cluster.

O resultado foi publicado no **IFIP/IEEE International Symposium on Integrated Network Management (IM 2021)** como **"QoE-Aware Container Scheduler for Co-located Cloud Environments"**, de Marcos Carvalho e Daniel F. Macedo. O escalonador melhorou a QoE média em **50%** em relação a outros escalonadores, o reescalonamento de recursos elevou a QoE média em **135%**, e a arquitetura eliminou por completo o superprovisionamento.

## O que eu fiz

Meu trabalho no laboratório foi de apoio à pesquisa nessa linha. Fiz revisão bibliográfica sobre orquestração de contêineres, gerenciamento de recursos em nuvem e métricas de qualidade de experiência, ajudei a modelar o comportamento dos serviços usados nos testes, analisei métricas de desempenho e dei suporte à preparação e execução de experimentos. Foi meu primeiro contato com pesquisa científica e com infraestrutura de nuvem em escala.

**Áreas:** computação em nuvem · Kubernetes · QoE · streaming de vídeo · análise de desempenho
