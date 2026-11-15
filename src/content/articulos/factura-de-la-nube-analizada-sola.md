---
title: 'La factura de la nube, analizada sola todos los meses'
description: 'Un proceso serverless mensual que baja la factura, la analiza con un LLM y publica el resumen en el canal del equipo.'
category: 'FinOps'
readingTime: 5
date: 2026-09-18
draft: true
color: signal
ficha:
  rol: 'Diseño e implementación'
  contexto: 'Revisar la factura a mano todos los meses llevaba tiempo y se postergaba'
  usuarios: 'Equipo de plataforma y liderazgo técnico'
  piezas: 'Función serverless programada, LLM, mensajería del equipo'
tags: ['FinOps', 'Serverless', 'LLM', 'Automatización']
---

> Borrador. Completar antes de publicar.

## El problema era la constancia

Revisar costos no es difícil; hacerlo todos los meses sí. Cuando dependía de que alguien se acordara, se postergaba justo los meses en que más hacía falta.

## El proceso

1. Una función programada baja la factura del mes.
2. La resume y la compara con el mes anterior.
3. Un LLM redacta el análisis: qué subió, qué bajó y qué conviene mirar.
4. Publica el resumen en el canal del equipo.

## Qué le pido al modelo y qué no

El modelo redacta, pero las cuentas las hace el código. [PENDIENTE: por qué separé cálculo y redacción.]

## Lo que salió mal

[PENDIENTE]

## Lo que haría distinto

[PENDIENTE]
