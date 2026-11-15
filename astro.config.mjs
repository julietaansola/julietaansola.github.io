// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Repo: julietaansola/julietaansola.github.io → se sirve en la raíz, sin `base`.
// Si algún día usás dominio propio: cambiá `site` y agregá public/CNAME.
export default defineConfig({
  site: 'https://julietaansola.github.io',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/estilo') && !page.includes('/404'),
      i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es-AR' } },
    }),
  ],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
});
