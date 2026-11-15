---
title: 'La factura de la nube, analizada sola todos los meses'
description: 'Un proceso serverless mensual que baja la factura, la analiza con un LLM y publica el resumen en el canal del equipo.'
category: 'FinOps'
readingTime: 4
key: factura-de-la-nube-analizada-sola
order: 10
draft: false
color: signal
ficha:
  rol: 'Diseño e implementación'
  contexto: 'Revisar la factura a mano todos los meses llevaba tiempo y se postergaba'
  usuarios: 'Equipo de plataforma y liderazgo técnico'
  piezas: 'Función serverless programada, LLM, mensajería del equipo'
tags: ['FinOps', 'Serverless', 'LLM', 'Automatización']
---

Revisar costos no es difícil; hacerlo todos los meses sí. Cuando dependía de que alguien se acordara, se postergaba justo los meses en que más hacía falta. La solución no fue una herramienta más sofisticada, sino sacar a las personas del paso de "acordarse".

## El proceso

1. Una función programada baja la factura del mes.
2. El código la agrupa y la compara con el mes anterior: qué servicios subieron, cuáles bajaron, qué apareció nuevo.
3. Un LLM redacta el análisis a partir de esos números: qué cambió, posibles causas y qué conviene mirar.
4. El resumen se publica en el canal del equipo.

Todo serverless: no hay nada que mantener encendido para algo que corre una vez por mes.

## Qué le pido al modelo y qué no

El modelo redacta, pero las cuentas las hace el código. Los modelos de lenguaje son buenos explicando y malos sumando: si se les pide calcular, a veces inventan con total seguridad. Separando cálculo y redacción, cada número del resumen es verificable y el modelo solo pone el contexto.

## Lo que salió mal

Los primeros resúmenes eran largos y nadie los leía. Listaban cada variación, aunque fuera de centavos. Los acotamos a lo que superara un umbral y a un máximo de puntos, con el detalle disponible para quien lo quiera.

## Lo que haría distinto

Etiquetaría los recursos por equipo y por proyecto antes de automatizar el análisis. Saber que un servicio subió sirve poco si no se sabe de quién es.
