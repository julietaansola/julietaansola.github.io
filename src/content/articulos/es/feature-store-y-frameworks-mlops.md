---
title: 'Feature store y frameworks para que ciencia de datos despliegue sola'
description: 'Convención de nombres entidad-clave-frecuencia, plantillas de pipelines y endpoints, y guías que también leen los asistentes de código.'
category: 'MLOps'
readingTime: 5
key: feature-store-y-frameworks-mlops
order: 9
draft: false
color: accent
ficha:
  rol: 'Diseño de frameworks y convenciones'
  contexto: 'Modelos que dependían de ingeniería para llegar a producción'
  usuarios: 'Ciencia de datos'
  piezas: 'Feature store, plantillas de pipelines y endpoints, guías'
tags: ['MLOps', 'Feature store', 'Plantillas', 'Autoservicio']
---

Un modelo que vive en un notebook no le sirve a nadie. Durante mucho tiempo, llevarlo a producción dependía de que ingeniería tuviera un hueco para reescribirlo. El objetivo fue que ciencia de datos pudiera desplegar sola, sin que eso significara que cada equipo inventara su propio camino.

## Nombres que explican el dato

Toda feature se nombra `entidad-clave-frecuencia`. Con eso se sabe de qué entidad habla, por qué clave se une y cada cuánto se actualiza, sin abrir documentación. Parece un detalle, pero fue lo que más ayudó a que las features se reutilizaran en lugar de recalcularse en cada proyecto.

## Plantillas para el camino feliz

Armamos plantillas de pipelines de entrenamiento y de endpoints de inferencia. La persona completa lo específico de su modelo y el resto viene incluido: despliegue, monitoreo, permisos, registro del modelo. El camino feliz es el más corto; salir de él es posible, pero requiere una conversación.

## Guías para personas y para asistentes

Escribimos las guías sabiendo que también las iban a leer asistentes de código. Eso cambió la forma de escribirlas: menos prosa, más ejemplos completos; reglas explícitas en lugar de sobreentendidos; un solo lugar por tema. Resultó que lo que ayuda a un asistente a generar código correcto también ayuda a una persona nueva en el equipo.

## Lo que salió mal

La primera versión de las plantillas intentaba cubrir todos los casos. Tenía tantas opciones que era más difícil de entender que escribir el pipeline desde cero. La recortamos al caso más común y dejamos los casos raros para extensiones.

## Lo que haría distinto

Haría las plantillas junto a un equipo de ciencia de datos real desde el día uno, con un modelo real. Diseñar para un usuario imaginario produce herramientas que nadie pidió.
