import { getCollection, type CollectionEntry } from 'astro:content';

export type Articulo = CollectionEntry<'articulos'>;

/** Artículos visibles: en producción se excluyen los borradores. Ordenados por `order`. */
export async function getArticulos(): Promise<Articulo[]> {
  const todos = await getCollection('articulos', ({ data }) =>
    import.meta.env.PROD ? !data.draft : true,
  );
  return todos.sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id));
}
