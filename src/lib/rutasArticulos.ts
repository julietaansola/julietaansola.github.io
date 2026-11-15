import type { Idioma } from '../i18n/ui';
import { getArticulos, getTraduccion, slugDe } from './articulos';

/** getStaticPaths compartido por las páginas de artículo de cada idioma. */
export async function rutasDeArticulos(lang: Idioma) {
  const articulos = await getArticulos(lang);
  const otro: Idioma = lang === 'en' ? 'es' : 'en';
  return Promise.all(
    articulos.map(async (articulo, i) => ({
      params: { slug: slugDe(articulo) },
      props: {
        lang,
        articulo,
        // "Siguiente" = el próximo en la lista; el último vuelve al primero.
        siguiente: articulos.length > 1 ? articulos[(i + 1) % articulos.length] : undefined,
        traduccion: await getTraduccion(articulo, otro),
      },
    })),
  );
}
