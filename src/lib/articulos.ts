import { getCollection, type CollectionEntry } from 'astro:content';
import type { Idioma } from '../i18n/ui';

export type Articulo = CollectionEntry<'articulos'>;

/** Idioma del artículo según su carpeta (en/ o es/). */
export const idiomaDe = (a: Articulo) => a.id.split('/')[0] as Idioma;

/** Slug para la URL: el nombre del archivo sin la carpeta de idioma. */
export const slugDe = (a: Articulo) => a.id.split('/').slice(1).join('/');

const visible = (a: Articulo) => (import.meta.env.PROD ? !a.data.draft : true);

/** Artículos visibles de un idioma (en producción sin borradores), ordenados por `order`. */
export async function getArticulos(lang: Idioma): Promise<Articulo[]> {
  const todos = await getCollection('articulos', (a) => idiomaDe(a) === lang && visible(a));
  return todos.sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id));
}

/** La versión del mismo artículo en otro idioma, si existe y está visible. */
export async function getTraduccion(a: Articulo, lang: Idioma): Promise<Articulo | undefined> {
  const [otra] = await getCollection(
    'articulos',
    (x) => idiomaDe(x) === lang && x.data.key === a.data.key && visible(x),
  );
  return otra;
}
