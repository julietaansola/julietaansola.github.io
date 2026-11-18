/**
 * Textos de interfaz y rutas por idioma.
 * Inglés es el idioma por defecto (sin prefijo, en /); español vive en /es/.
 */
export const idiomas = { en: 'English', es: 'Español' } as const;
export const idiomaPorDefecto = 'en';
export type Idioma = keyof typeof idiomas;
export const listaIdiomas = Object.keys(idiomas) as Idioma[];

/** Texto traducido en los dos idiomas. */
export type Tx = Record<Idioma, string>;
export const tx = (v: Tx | string, lang: Idioma) => (typeof v === 'string' ? v : v[lang]);

/** Código de idioma para <html lang> y Open Graph. */
export const locale: Record<Idioma, { html: string; og: string }> = {
  en: { html: 'en', og: 'en_US' },
  es: { html: 'es-AR', og: 'es_AR' },
};

/** Rutas base por idioma. */
export const rutas = {
  home: { en: '/', es: '/es/' },
  articulos: { en: '/articles/', es: '/es/articulos/' },
  rss: { en: '/rss.xml', es: '/es/rss.xml' },
} satisfies Record<string, Record<Idioma, string>>;

export const rutaArticulo = (lang: Idioma, slug: string) => `${rutas.articulos[lang]}${slug}/`;

export const ui = {
  en: {
    'site.nombre': 'Julieta Ansola',
    'site.nombreCompleto': 'Julieta Ansola Berreaute',
    'site.descripcion':
      'Julieta Ansola Berreaute, Data and AI Specialist in Buenos Aires with 8+ years in platform engineering. Data and AI platforms, real-time data, Kubernetes, MLOps, LLMOps and GenAI in production on AWS.',
    'site.saltar': 'Skip to content',
    'site.idioma': 'Language',
    'site.cambiarIdioma': 'Leer en español',

    'nav.label': 'Main',
    'nav.menu': 'Menu',
    'nav.recorrido': 'Journey',
    'nav.proyectos': 'Projects',
    'nav.charlas': 'Talks',
    'nav.cv': 'CV',
    'nav.sobreMi': 'About me',
    'nav.contacto': 'Contact',

    'hero.etiqueta': 'Data & AI Specialist · Buenos Aires',
    'hero.titulo': 'I build the platforms that take data and AI',
    'hero.tituloAcento': 'to production.',
    'hero.bajada':
      'I design and lead data and artificial intelligence platforms: streaming, Kubernetes, MLOps and GenAI with observability, cost and evaluation from day one. Here I write about what I learned building them.',
    'hero.verProyectos': 'See projects',
    'hero.verCharlas': 'See talks',
    'hero.descargarCV': 'Download CV',
    'hero.torre': 'Tower of blocks with the areas I work in',

    'recorrido.titulo': 'Journey',
    'recorrido.intro': 'From full stack to data and AI platforms, from the most recent role to the first.',
    'recorrido.hoy': 'now',

    'mapa.titulo': 'Knowledge map',
    'mapa.intro':
      'How what I know came together: each role added new pieces and reinforced others. Hover or tab through a role or a topic to see its connections.',
    'mapa.label': 'Map connecting each role with the knowledge I used and learned',
    'mapa.lista': 'View the map as a list',
    'mapa.desliza': 'Swipe to see the full map →',

    'proyectos.titulo': 'Projects',
    'proyectos.intro':
      'What I built and how I decided. No company names or internal figures: the focus is on the decisions.',
    'proyectos.leer': 'Read the article',
    'proyectos.minutos': 'min read',
    'proyectos.verTodos': 'See all articles',
    'proyectos.vacio': 'The first articles will be here soon.',

    'charlas.titulo': 'Talks',
    'charlas.intro': 'Conferences, interviews and meetups where I shared what I have been building.',
    'charlas.destacadas': 'Featured',
    'charlas.mas': 'More talks and interviews',
    'charlas.ver': 'Watch video',
    'charlas.sinVideo': 'No video published',
    'charlas.cerrar': 'Close video',
    'charlas.modal': 'Talk video',

    'cv.titulo': 'CV',
    'cv.perfil': 'Profile',
    'cv.certificaciones': 'Certifications',
    'cv.temas': 'Topics',
    'cv.descargar': 'Download PDF',

    'fuera.titulo': 'Away from the keyboard',
    'fuera.favorito': 'Favorite sets',

    'contacto.titulo': 'Building a data or AI platform? Let’s talk.',
    'contacto.bajada':
      'If you are designing a platform, want me to give a talk or just want to compare notes, write to me.',
    'contacto.linkedin': 'Message me on LinkedIn',
    'contacto.email': 'Send me an email',

    'articulo.volver': 'Back to projects',
    'articulo.ficha': 'Project card',
    'articulo.rol': 'My role',
    'articulo.contexto': 'Context',
    'articulo.usuarios': 'Users',
    'articulo.piezas': 'Pieces',
    'articulo.etiquetas': 'Tags',
    'articulo.siguiente': 'Next article',
    'articulo.borrador': 'Draft: not published',

    'articulos.titulo': 'Articles',
    'articulos.descripcion':
      'Articles about data and AI platforms: platform engineering, streaming, MLOps, GenAI, agents, observability and FinOps.',
    'articulos.uno': 'article',
    'articulos.varios': 'articles',

    'footer.hecho': 'Built with blocks, Astro and plenty of coffee.',
    'footer.rss': 'RSS',
    'footer.arriba': 'Back to top',

    '404.titulo': 'This piece is not in the box.',
    '404.bajada': 'The page you are looking for does not exist or has moved.',
    '404.volver': 'Back to home',
  },
  es: {
    'site.nombre': 'Julieta Ansola',
    'site.nombreCompleto': 'Julieta Ansola Berreaute',
    'site.descripcion':
      'Julieta Ansola Berreaute, Data and AI Specialist en Buenos Aires con más de 8 años en ingeniería de plataforma. Plataformas de datos e IA, datos en tiempo real, Kubernetes, MLOps, LLMOps y GenAI en producción sobre AWS.',
    'site.saltar': 'Saltar al contenido',
    'site.idioma': 'Idioma',
    'site.cambiarIdioma': 'Read in English',

    'nav.label': 'Principal',
    'nav.menu': 'Menú',
    'nav.recorrido': 'Recorrido',
    'nav.proyectos': 'Proyectos',
    'nav.charlas': 'Charlas',
    'nav.cv': 'CV',
    'nav.sobreMi': 'Sobre mí',
    'nav.contacto': 'Contacto',

    'hero.etiqueta': 'Data & AI Specialist · Buenos Aires',
    'hero.titulo': 'Construyo las plataformas que llevan datos e IA',
    'hero.tituloAcento': 'a producción.',
    'hero.bajada':
      'Diseño y lidero plataformas de datos e inteligencia artificial: streaming, Kubernetes, MLOps y GenAI con observabilidad, costos y evaluación desde el primer día. Acá escribo sobre lo que aprendí construyéndolas.',
    'hero.verProyectos': 'Ver proyectos',
    'hero.verCharlas': 'Ver charlas',
    'hero.descargarCV': 'Descargar CV',
    'hero.torre': 'Torre de bloques con las áreas en las que trabajo',

    'recorrido.titulo': 'Recorrido',
    'recorrido.intro': 'De full stack a plataformas de datos e IA, del más reciente al primero.',
    'recorrido.hoy': 'hoy',

    'mapa.titulo': 'Mapa de conocimientos',
    'mapa.intro':
      'Cómo se fue armando lo que sé: cada rol sumó piezas nuevas y reforzó otras. Pasá el mouse o navegá con el teclado por un rol o un tema para ver sus conexiones.',
    'mapa.label': 'Mapa que conecta cada rol con los conocimientos que usé y aprendí',
    'mapa.lista': 'Ver el mapa como lista',
    'mapa.desliza': 'Deslizá para ver el mapa completo →',

    'proyectos.titulo': 'Proyectos',
    'proyectos.intro':
      'Lo que construí y cómo lo decidí. Sin nombres de empresas ni cifras internas: el foco está en las decisiones.',
    'proyectos.leer': 'Leer el artículo',
    'proyectos.minutos': 'min de lectura',
    'proyectos.verTodos': 'Ver todos los artículos',
    'proyectos.vacio': 'Pronto vas a encontrar acá los primeros artículos.',

    'charlas.titulo': 'Charlas',
    'charlas.intro': 'Conferencias, entrevistas y meetups donde conté lo que vengo construyendo.',
    'charlas.destacadas': 'Destacadas',
    'charlas.mas': 'Más charlas y entrevistas',
    'charlas.ver': 'Ver video',
    'charlas.sinVideo': 'Sin video publicado',
    'charlas.cerrar': 'Cerrar video',
    'charlas.modal': 'Video de la charla',

    'cv.titulo': 'CV',
    'cv.perfil': 'Perfil',
    'cv.certificaciones': 'Certificaciones',
    'cv.temas': 'Temas',
    'cv.descargar': 'Descargar PDF',

    'fuera.titulo': 'Fuera del teclado',
    'fuera.favorito': 'Sets favoritos',

    'contacto.titulo': '¿Armando una plataforma de datos o de IA? Hablemos.',
    'contacto.bajada':
      'Si estás diseñando una plataforma, querés que dé una charla o simplemente comparar notas, escribime.',
    'contacto.linkedin': 'Escribime por LinkedIn',
    'contacto.email': 'Mandame un email',

    'articulo.volver': 'Volver a proyectos',
    'articulo.ficha': 'Ficha del proyecto',
    'articulo.rol': 'Mi rol',
    'articulo.contexto': 'Contexto',
    'articulo.usuarios': 'Usuarios',
    'articulo.piezas': 'Piezas',
    'articulo.etiquetas': 'Etiquetas',
    'articulo.siguiente': 'Siguiente artículo',
    'articulo.borrador': 'Borrador: no se publica',

    'articulos.titulo': 'Artículos',
    'articulos.descripcion':
      'Artículos sobre plataformas de datos e IA: platform engineering, streaming, MLOps, GenAI, agentes, observabilidad y FinOps.',
    'articulos.uno': 'artículo',
    'articulos.varios': 'artículos',

    'footer.hecho': 'Hecho con bloques, Astro y mucho café.',
    'footer.rss': 'RSS',
    'footer.arriba': 'Volver arriba',

    '404.titulo': 'Esta pieza no está en la caja.',
    '404.bajada': 'La página que buscás no existe o cambió de lugar.',
    '404.volver': 'Volver al inicio',
  },
} as const satisfies Record<Idioma, Record<string, string>>;

export type Clave = keyof (typeof ui)['en'];

export function getIdioma(url: URL): Idioma {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const [, primero] = url.pathname.slice(base.length).split('/');
  return primero === 'es' ? 'es' : idiomaPorDefecto;
}

export function useTranslations(lang: Idioma = idiomaPorDefecto) {
  return function t(clave: Clave): string {
    return ui[lang][clave] ?? ui[idiomaPorDefecto][clave];
  };
}
