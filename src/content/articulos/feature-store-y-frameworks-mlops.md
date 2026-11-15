---
title: 'Feature store y frameworks para que ciencia de datos despliegue sola'
description: 'Convención de nombres entidad-clave-frecuencia, plantillas de pipelines y endpoints, y guías que también leen los asistentes de código.'
category: 'MLOps'
readingTime: 7
date: 2026-09-26
draft: true
color: accent
ficha:
  rol: 'Diseño de frameworks y convenciones'
  contexto: 'Modelos que dependían de ingeniería para llegar a producción'
  usuarios: 'Ciencia de datos'
  piezas: 'Feature store, plantillas de pipelines y endpoints, guías'
tags: ['MLOps', 'Feature store', 'Plantillas', 'Autoservicio']
---

> Borrador. Completar antes de publicar.

## Nombres que explican el dato

Toda feature se nombra `entidad-clave-frecuencia`. Con eso se sabe de qué entidad habla, por qué clave se une y cada cuánto se actualiza, sin abrir documentación.

## Plantillas para el camino feliz

Plantillas de pipelines de entrenamiento y de endpoints de inferencia: la persona completa lo específico de su modelo y el resto (despliegue, monitoreo, permisos) viene incluido.

## Guías para personas y para asistentes

Escribimos las guías pensando en que también las lean los asistentes de código. [PENDIENTE: qué cambió en la forma de escribirlas.]

## Lo que salió mal

[PENDIENTE]

## Lo que haría distinto

[PENDIENTE]
