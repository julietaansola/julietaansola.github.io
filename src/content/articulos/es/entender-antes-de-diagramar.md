---
title: 'Entender antes de diagramar'
description: 'Lo que aprendí como Solutions Architect: la mejor arquitectura empieza por entender qué necesita el cliente, no por elegir servicios.'
category: 'Arquitectura'
readingTime: 5
key: entender-antes-de-diagramar
order: 2
draft: false
color: green
ficha:
  rol: 'Solutions Architect'
  contexto: 'Asesoría técnica a empresas de distintos tamaños e industrias'
  usuarios: 'Equipos técnicos y de negocio de cada cliente'
  piezas: 'Entrevistas, requerimientos, diagramas, pruebas de concepto'
tags: ['Arquitectura', 'Cloud', 'Clientes', 'Requerimientos']
---

Como Solutions Architect acompañé a muchísimas empresas, de industrias y tamaños muy distintos. Si tuviera que quedarme con una sola lección de esos años, sería esta: el error más común no es elegir mal un servicio. Es sentarse a diagramar antes de entender qué hay que resolver.

## La tentación de bajar a lo técnico

Las personas técnicas tenemos un reflejo: alguien describe un problema y nuestra cabeza ya está armando la arquitectura. "Necesitamos analizar datos" se convierte en un data lake, un pipeline de streaming y un tablero, antes de que la otra persona termine la frase.

El problema es que ese diagrama responde a la pregunta que nosotros imaginamos, no a la que el cliente tenía. Y un diagrama prolijo da una falsa sensación de avance: parece que ya se resolvió algo, cuando en realidad todavía no se entendió.

## Qué pregunto antes de dibujar

Con el tiempo armé un orden de preguntas que me obliga a quedarme del lado del problema:

1. **¿Qué decisión o proceso del negocio va a cambiar?** Si nadie puede responderlo, todavía no hay un proyecto.
2. **¿Quién lo va a usar y cómo trabaja hoy?** El sistema actual, aunque sea una planilla, dice mucho de lo que importa.
3. **¿Qué pasa si no se hace?** Mide la urgencia real y ordena prioridades.
4. **¿Qué restricciones hay?** Equipo, presupuesto, regulación, plazos, lo que ya existe.
5. **¿Cómo vamos a saber que funcionó?** Si no hay una forma de medir el éxito, no hay forma de elegir entre opciones.

Recién con esas respuestas tiene sentido hablar de servicios.

## El requerimiento detrás del pedido

Muchas veces el pedido inicial ya viene con la solución incluida: "queremos un modelo de machine learning", "necesitamos migrar a Kubernetes". Vale la pena preguntar por qué. A veces la respuesta confirma el camino; otras veces aparece que el problema real se resolvía con algo mucho más simple, o que había que resolver otra cosa primero.

No se trata de desconfiar del cliente, sino de ayudarlo a separar el objetivo de la herramienta. El cliente conoce su negocio; mi trabajo es traducirlo a una arquitectura, no reemplazarlo por la que a mí me gusta.

## Lo que salió mal

Me pasó, sobre todo al principio, de llegar a una reunión con una arquitectura de referencia lista para presentar. Técnicamente era sólida. Pero a los diez minutos quedaba claro que el equipo no tenía cómo operarla, o que el problema que más les dolía era otro. La conversación se iba en defender un diagrama en lugar de entender una necesidad.

## Lo que hago distinto ahora

- La primera reunión es para escuchar. Si dibujo algo, es el proceso actual, no la solución.
- Escribo el problema en una o dos frases y lo valido con el cliente antes de proponer nada.
- Presento opciones con sus costos y riesgos, no una única respuesta "correcta".
- Diseño para el equipo que lo va a operar, no para el diagrama ideal.

La mejor arquitectura no es la más completa: es la que resuelve el problema correcto con lo que ese equipo puede sostener.
