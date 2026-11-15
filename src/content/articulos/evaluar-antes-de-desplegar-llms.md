---
title: 'Evaluar antes de desplegar: gates de calidad para LLMs'
description: 'Prompts versionados por ambiente, datasets de referencia, un modelo que juzga a otro y alertas por error, latencia y caída de tráfico.'
category: 'LLMOps'
readingTime: 8
date: 2026-10-28
draft: true
color: red
ficha:
  rol: 'Diseño del proceso de evaluación y despliegue'
  contexto: 'Cambios de prompt que llegaban a producción sin pruebas'
  usuarios: 'Equipos que desarrollan asistentes y agentes'
  piezas: 'Registro de prompts, datasets de referencia, LLM-as-judge, alertas'
tags: ['LLMOps', 'Evaluación', 'CI/CD', 'Observabilidad']
---

> Borrador. Completar antes de publicar.

## Un prompt es código

El cambio de mentalidad más importante fue tratar al prompt como código: versionado, revisado y desplegado. Cada prompt tiene versiones y cada ambiente activa la suya.

## El gate: nada pasa sin evaluación

Antes de promover una versión, corre contra un dataset de referencia. Un modelo juzga las respuestas de otro según criterios escritos. Si no supera el umbral, no se despliega.

[PENDIENTE: cómo armamos los datasets de referencia y quién los mantiene.]

## Después del despliegue

El gate no alcanza: también alertamos por tasa de error, latencia y caída de tráfico, que muchas veces es la primera señal de que algo se rompió para las personas usuarias.

## Lo que salió mal

Confiar demasiado en el modelo juez al principio. [PENDIENTE: ejemplo genérico de un caso donde el juez aprobó algo que estaba mal y cómo lo corregimos.]

## Lo que haría distinto

[PENDIENTE]
