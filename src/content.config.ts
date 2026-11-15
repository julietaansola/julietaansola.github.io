import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { COLORES } from './lib/colores';

const articulos = defineCollection({
  loader: glob({ pattern: '{en,es}/*.md', base: './src/content/articulos' }),
  schema: z.object({
    /** Une las versiones de un mismo artículo en distintos idiomas. */
    key: z.string(),
    title: z.string(),
    description: z.string(),
    category: z.string(),
    readingTime: z.number().int().positive(),
    /** Orden de aparición (menor = primero). Los artículos no llevan fecha. */
    order: z.number().int(),
    draft: z.boolean().default(false),
    color: z.enum(COLORES).default('accent'),
    ficha: z
      .object({
        rol: z.string(),
        contexto: z.string(),
        usuarios: z.string(),
        piezas: z.string(),
      })
      .optional(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { articulos };
