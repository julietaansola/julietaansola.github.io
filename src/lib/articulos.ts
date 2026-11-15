import { getCollection, type CollectionEntry } from 'astro:content';

export type Articulo = CollectionEntry<'articulos'>;

/** Artículos visibles: en producción se excluyen los borradores. Más nuevo primero. */
export async function getArticulos(): Promise<Articulo[]> {
  const todos = await getCollection('articulos', ({ data }) =>
    import.meta.env.PROD ? !data.draft : true,
  );
  return todos.sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id),
  );
}
