import rss from '@astrojs/rss';
import { getArticulos, slugDe } from './articulos';
import { ui, locale, rutaArticulo, type Idioma } from '../i18n/ui';

/** Feed RSS de los artículos publicados en un idioma. */
export async function feed(lang: Idioma, site: URL) {
  const articulos = (await getArticulos(lang)).filter((a) => !a.data.draft);
  return rss({
    title: ui[lang]['site.nombreCompleto'],
    description: ui[lang]['site.descripcion'],
    site,
    customData: `<language>${locale[lang].html}</language>`,
    items: articulos.map((a) => ({
      title: a.data.title,
      description: a.data.description,
      categories: [a.data.category, ...a.data.tags],
      link: rutaArticulo(lang, slugDe(a)),
    })),
  });
}
