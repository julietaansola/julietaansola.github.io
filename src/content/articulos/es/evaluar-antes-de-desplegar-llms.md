---
title: 'Evaluar antes de desplegar: gates de calidad para LLMs'
description: 'Prompts versionados por ambiente, datasets de referencia, un modelo que juzga a otro y alertas por error, latencia y caída de tráfico.'
category: 'LLMOps'
readingTime: 6
key: evaluar-antes-de-desplegar-llms
order: 5
draft: false
color: red
ficha:
  rol: 'Diseño del proceso de evaluación y despliegue'
  contexto: 'Cambios de prompt que llegaban a producción sin pruebas'
  usuarios: 'Equipos que desarrollan asistentes y agentes'
  piezas: 'Registro de prompts, datasets de referencia, LLM-as-judge, alertas'
tags: ['LLMOps', 'Evaluación', 'CI/CD', 'Observabilidad']
---

Un cambio de una línea en un prompt puede romper un producto entero, y lo peor es que no falla: responde, solo que peor. Por eso el cambio de mentalidad más importante fue tratar al prompt como código: versionado, revisado, probado y desplegado.

## Prompts versionados y activados por ambiente

Cada prompt tiene versiones, y cada ambiente activa la suya. Desarrollo puede estar probando la versión nueva mientras producción sigue con la anterior. Volver atrás es cambiar un puntero, no buscar en el historial qué decía el prompt la semana pasada.

## El gate: nada pasa sin evaluación

Antes de promover una versión, se corre contra un dataset de referencia: preguntas reales (o representativas) con la respuesta esperada o, al menos, los criterios que una buena respuesta tiene que cumplir.

Los datasets los arma y mantiene el equipo que conoce el dominio, no el de plataforma. La plataforma pone el mecanismo; el producto pone el criterio. Cada vez que aparece un error en producción, ese caso se suma al dataset para que no vuelva a pasar.

## Un modelo que juzga a otro

Revisar cientos de respuestas a mano no escala, así que un modelo evalúa las respuestas de otro según criterios escritos: si es correcta, si se apoya en las fuentes, si respeta el tono. Si el puntaje no supera el umbral, la versión no se despliega.

## Después del despliegue

El gate no alcanza. En producción alertamos por tasa de error, latencia y, sobre todo, caída de tráfico: muchas veces es la primera señal de que algo se rompió para las personas usuarias, aunque todo "funcione".

## Lo que salió mal

Al principio confiamos demasiado en el modelo juez. Aprobaba respuestas que sonaban bien pero estaban mal, porque evaluaba la forma más que el fondo. Lo corregimos con criterios más concretos, ejemplos de respuestas buenas y malas en sus instrucciones y una revisión humana periódica de una muestra, para calibrar al juez contra personas.

## Lo que haría distinto

Arrancaría con un dataset chico pero bien curado antes que con uno grande y ruidoso. Veinte casos bien elegidos enseñan más que mil generados sin criterio.
