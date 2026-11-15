---
title: 'Un Internal Developer Platform para datos e IA'
description: 'Cómo diseñé un portal de autoservicio donde la infraestructura se pide con un formulario, se despliega por pull request y, cuando algo falla, lo dice.'
category: 'Platform engineering'
readingTime: 6
key: internal-developer-platform-datos-ia
order: 1
draft: false
color: accent
ficha:
  rol: 'Diseño de la plataforma y liderazgo técnico'
  contexto: 'Equipos de datos e IA esperando infraestructura de otro equipo'
  usuarios: 'Ingeniería de datos, ciencia de datos y equipos de producto'
  piezas: 'Portal, blueprints de IaC, repositorio GitOps, motor de permisos'
tags: ['Platform engineering', 'IaC', 'GitOps', 'Autoservicio', 'Permisos']
---

Durante mucho tiempo, pedir infraestructura para un proyecto de datos era abrir un ticket y esperar. El equipo de plataforma era el cuello de botella, y no por falta de ganas: cada pedido era un poco distinto, y cada diferencia había que charlarla. Cuando empezamos a diseñar un Internal Developer Platform, el objetivo no era "tener un portal". Era que el camino correcto fuera también el más corto.

Estas son las decisiones que más pesaron. Las herramientas vinieron después.

## El blueprint es el contrato

Lo primero que decidí fue que el portal no iba a tener formularios escritos a mano. Cada blueprint de infraestructura (un módulo versionado con su archivo de variables) es el contrato: el portal lee ese archivo y arma el formulario a partir de los tipos, las descripciones y las validaciones que ya están ahí.

Esto parece un detalle, pero cambió la conversación. Si alguien quiere un campo nuevo, no se pide "un cambio en el portal": se cambia el blueprint, se revisa como cualquier código y el formulario aparece solo. Hay una sola fuente de verdad, y vive al lado de la infraestructura.

## Tres capas de valores

El problema clásico de los formularios de infraestructura es que preguntan demasiado. Separé los valores en tres capas:

1. **Lo que edita la persona usuaria.** Nombre del proyecto, tamaño, si necesita GPU. Pocas cosas, y todas con sentido para quien pide.
2. **Lo que depende del ecosistema.** Redes, cuentas, convenciones del dominio. Lo resuelve la plataforma según dónde se despliega, nadie lo tipea.
3. **Lo que la infraestructura descubre sola.** Identificadores que existen recién después de crear algo, endpoints, versiones. Se leen en tiempo de despliegue.

La regla fue: si un valor puede deducirse, no se pregunta. Cada campo que sacamos del formulario es un error menos posible.

## Todo sale por pull request

Ningún despliegue sale "directo" desde el portal. El portal genera un pull request a un repositorio con una estructura fija: `dominio/proyecto/ambiente`. Ahí quedan los valores de las tres capas, ya resueltos.

Elegí este camino porque nos daba gratis tres cosas que de otra forma hubiera tenido que construir: historial, revisión y la posibilidad de volver atrás. Además, la carpeta dice exactamente qué existe y dónde, sin consultar ninguna base de datos. Para auditoría, fue la mejor decisión que tomamos.

## Permisos como usuario + rol + alcance

Los permisos se modelan como una tupla: **usuario + rol + alcance**, donde el alcance puede ser global, un dominio o un proyecto. Los roles son acumulativos: tener un rol en un dominio te da ese rol en todos sus proyectos, y sumar otro rol en un proyecto puntual no te saca nada.

Probé antes un modelo con roles fijos por equipo y se rompió en cuanto apareció la primera persona que trabajaba en dos dominios. Pensar en alcances, en lugar de equipos, lo hizo mucho más simple de razonar y de auditar.

## "Requiere intervención" es un estado, no un fracaso

Acá está lo que haría distinto desde el principio. En la primera versión, cuando un despliegue fallaba, la plataforma reintentaba. A veces funcionaba; muchas veces no, y el pedido quedaba dando vueltas sin que nadie supiera por qué.

Lo cambiamos por un estado explícito: **requiere intervención**. Si algo falla de una forma que un reintento no va a arreglar (un permiso faltante, una cuota, un valor inválido), el pedido se frena, muestra el error en lenguaje claro y avisa a quien tiene que actuar. Los reintentos silenciosos esconden problemas; un estado visible los convierte en trabajo que alguien puede hacer.

Me costó aceptarlo porque se ve "peor" en un tablero: aparecen pedidos en rojo. Pero ese rojo es honesto, y la confianza en la plataforma subió justamente por eso.

## Lo que me llevo

- Diseñá el contrato antes que la interfaz. Si el formulario sale del código, nunca se desincroniza.
- Cada campo que se puede deducir es un campo que no hay que preguntar.
- Git ya resolvió el historial y la revisión: aprovechalo.
- Los permisos se piensan por alcance, no por organigrama.
- Fallar a la vista es mejor que reintentar a ciegas.

El resultado que más me importa: pedir infraestructura pasó de llevar días a llevar minutos.
