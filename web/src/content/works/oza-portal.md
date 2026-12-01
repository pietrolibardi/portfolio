---
title: Portal do Cliente OZA
banner: /works/oza-portal/banner.jpg
role: Full-Stack Developer · projeto para a OZA Rochas do Brasil
tags: [React Native, Expo, TypeScript, Web e mobile]
link: https://portalclientes.ozarochas.com.br/
---

A **OZA Rochas do Brasil** trabalha com rochas ornamentais, como granitos e mármores, e vende para clientes que compram em volume e costumam pagar em parcelas. Antes, acompanhar um pedido ou conseguir a segunda via de uma parcela dependia de falar com o financeiro. O **Portal do Cliente** resolve isso: o cliente entra com seu **CPF ou CNPJ**, acompanha os pedidos e **quita as parcelas** sozinho, de forma rápida e segura.

## O que eu fiz

Desenvolvi o portal para a OZA, da interface à integração com os dados da empresa. O front-end foi construído em **React Native com TypeScript** e publicado na web com **react-native-web**. A mesma base de código serve o navegador e pode virar app para Android e iOS sem reescrever as telas. Cuidei da experiência do começo ao fim: login por CPF/CNPJ com máscara e validação, fluxo de primeiro acesso e recuperação de senha, e as telas de pedidos e parcelas, pensadas para clientes que não querem perder tempo.

Do lado dos dados, o portal consome uma API que reúne os pedidos, os títulos e a situação financeira de cada cliente a partir dos sistemas de gestão da empresa, e oferece as formas de pagamento das parcelas em aberto. Também dei atenção a detalhes que fazem o produto parecer profissional: **tema claro e escuro** que respeita a preferência do sistema e é aplicado antes do carregamento, sem piscar a tela, e foco visível só na navegação por teclado, mantendo a acessibilidade sem poluir a interface.

**Stack:** React Native · react-native-web · Expo · TypeScript · APIs REST
