---
title: OZA Customer Portal
banner: /works/oza-portal/banner.jpg
role: Full-Stack Developer · project for OZA Rochas do Brasil
tags: [React Native, Expo, TypeScript, Web and mobile]
link: https://portalclientes.ozarochas.com.br/
---

**OZA Rochas do Brasil** works with natural stone, such as granite and marble, and sells to customers who buy in volume and usually pay in installments. Before, tracking an order or getting a copy of an installment bill meant contacting the finance team. The **Customer Portal** fixes that: customers sign in with their **CPF or CNPJ** (Brazilian tax IDs), track their orders and **pay their installments** on their own, quickly and securely.

## What I did

I built the portal for OZA, from the interface to the integration with the company's data. The front end was built in **React Native with TypeScript** and shipped to the web with **react-native-web**. The same codebase serves the browser and can become an Android and iOS app without rewriting screens. I owned the experience end to end: CPF/CNPJ sign-in with masking and validation, first-access and password-recovery flows, and the order and installment screens, designed for customers who don't want to waste time.

On the data side, the portal consumes an API that brings together each customer's orders, bills and financial status from the company's management systems, and offers payment options for open installments. I also cared about the details that make a product feel professional: a **light and dark theme** that follows the system preference and is applied before the app loads, with no flash, and focus outlines shown only for keyboard navigation, keeping it accessible without cluttering the interface.

**Stack:** React Native · react-native-web · Expo · TypeScript · REST APIs
