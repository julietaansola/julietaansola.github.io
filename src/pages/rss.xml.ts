import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getArticulos } from '../lib/articulos';
import { ui } from '../i18n/ui';

export async function GET(context: APIContext) {
  const articulos = (await getArticulos()).filter((a) => !a.data.draft);
  return rss({
    title: ui.es['site.nombreCompleto'],
    description: ui.es['site.descripcion'],
    site: context.site!,
    customData: '<language>es-AR</language>',
    items: articulos.map((a) => ({
      title: a.data.title,
      description: a.data.description,
      pubDate: a.data.date,
      categories: [a.data.category, ...a.data.tags],
      link: `/articulos/${a.id}/`,
    })),
  });
}
