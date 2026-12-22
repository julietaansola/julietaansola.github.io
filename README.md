# julietaansola.github.io

Sitio personal (portfolio + blog) de Julieta Ansola Berreaute, hecho con [Astro](https://astro.build) y publicado en GitHub Pages: **https://julietaansola.github.io**

## Correr en local

Requiere Node 22 o superior.

```sh
npm install
npm run dev       # http://localhost:4321 (muestra también los borradores)
npm run build     # chequeo de tipos + build a dist/
npm run preview   # sirve dist/ para revisarlo como en producción
```

La página `/estilo` muestra los tokens y componentes del sistema de diseño (no se indexa).

## Estructura

```
src/
├── components/        Pieza, Boton, Etiqueta, Tarjeta (sistema de diseño) + secciones de la home
├── content/articulos/ artículos en Markdown (en/ y es/)
├── views/             vistas compartidas por las páginas de cada idioma
├── data/              recorrido.ts, charlas.ts, perfil.ts, mapa.ts (contenido como datos)
├── i18n/ui.ts         textos de interfaz y rutas (en por defecto, es en /es/)
├── layouts/           Base.astro
├── pages/             /, /articles, /es, /es/articulos, /estilo, 404, rss.xml, og/<idioma>/*.png
└── styles/            tokens.css (custom properties) y global.css
public/
└── Julieta-Ansola-Data-AI-Specialist.pdf  ← CV (sin teléfono); el nombre se define en src/data/perfil.ts
```

## Escribir un artículo nuevo

1. Creá `src/content/articulos/en/my-article.md` (URL: `/articles/my-article/`) y, si querés la versión en español, `src/content/articulos/es/mi-articulo.md` (URL: `/es/articulos/mi-articulo/`). Las dos llevan el mismo `key`.
2. Frontmatter:

```yaml
---
key: mi-articulo          # igual en las dos versiones (en y es)
title: 'Título'
description: 'Bajada de una o dos líneas (también se usa en SEO y RSS).'
category: 'Platform engineering'
readingTime: 6            # minutos
order: 11                 # orden de aparición (menor = primero); los artículos no llevan fecha
draft: true               # true = no se publica; en `npm run dev` sí se ve
color: accent             # accent | signal | red | green | ink | paper
ficha:                    # opcional: los 4 datos del encabezado
  rol: '...'
  contexto: '...'
  usuarios: '...'
  piezas: '...'
tags: ['Kubernetes', 'MLOps']
---
```

3. Escribí en Markdown. Para publicar, cambiá `draft` a `false` y hacé push.

> Los borradores en curso viven en `borradores/`, que está en `.gitignore`: quedan solo en tu compu y no se suben a GitHub. Para publicar uno, movelo a `src/content/articulos/es/` (y su traducción a `en/`), poné `draft: false` y hacé push.

La imagen Open Graph de cada artículo se genera sola en el build (`/og/<idioma>/<slug>.png`).

## Editar recorrido, charlas y CV

- `src/data/recorrido.ts`: roles, del más nuevo al más viejo.
- `src/data/charlas.ts`: `destacada: true` las muestra como tarjeta grande. El video se abre en un modal con youtube-nocookie y el iframe se carga recién al hacer clic.
- `src/data/perfil.ts`: perfil, certificaciones, temas, contacto y "Fuera del teclado".
- `src/data/mapa.ts`: áreas, temas y qué temas se conectan con cada rol en el mapa de conocimientos. La ubicación de cada tema se calcula sola en el build.

Buscá `[PENDIENTE` en el repo para ver lo que falta completar (`grep -rn "PENDIENTE" src`).

## Idiomas

El sitio está en **inglés por defecto** (`/`, `/articles/…`) y en **español** bajo `/es/` (`/es/articulos/…`). El botón EN/ES del header lleva a la misma página en el otro idioma.

- Textos de interfaz: `src/i18n/ui.ts` (diccionarios `en` y `es`).
- Datos (`src/data/*.ts`): los textos traducibles son objetos `{ en: '…', es: '…' }`.
- Artículos: `src/content/articulos/en/` y `src/content/articulos/es/`. Las dos versiones de un mismo artículo comparten el campo `key`; así el sitio sabe a cuál traducción enlazar. Si un artículo existe solo en un idioma, aparece solo en ese idioma.

## Deploy

Cada push a `main` corre `.github/workflows/deploy.yml` (workflow oficial de Astro: `withastro/action` + `actions/deploy-pages`) y publica en GitHub Pages.

Configuración única en GitHub: **Settings → Pages → Source: GitHub Actions**.

Si más adelante usás dominio propio: cambiá `site` en `astro.config.mjs` (y en `public/robots.txt`), agregá `public/CNAME` con el dominio y configuralo en Settings → Pages.

## Decisiones

- Sin analytics ni cookies. Las fuentes se cargan desde Google Fonts.
- Accesibilidad: contraste AA, foco visible, navegación por teclado, áreas táctiles de 44px, `prefers-reduced-motion` respetado.
- Estilo "bloques": formas propias, sin ladrillos con tetones ni referencias visuales a marcas de juguetes.

## Portada y CV

La portada separa proyectos y artículos. Los casos se enlazan por la clave de traducción del artículo. Las dos charlas destacadas usan las miniaturas públicas de los videos, con el reproductor bajo demanda.

El enlace anterior al PDF conserva el perfil de ingeniería de plataformas. El otro archivo es la versión de arquitectura de soluciones. Para actualizar las dos versiones, editá `scripts/resumes.py`, instalá ReportLab 4 en un entorno de Python y ejecutá `python3 scripts/resumes.py` en la raíz. Revisá los dos PDF y confirmá que las fechas coincidan con `src/data/recorrido.ts`.
