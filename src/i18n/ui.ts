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
    'site.descripcion': 'Julieta Ansola Berreaute builds data and AI platforms and accessible open-source tools. Former AWS Solutions Architect and speaker at AWS re:Invent and TEDx.',
    'site.saltar': 'Skip to content',
    'site.idioma': 'Language',
    'site.cambiarIdioma': 'Leer en español',

    'nav.label': 'Main',
    'nav.menu': 'Menu',
    'nav.recorrido': 'Experience',
    'nav.proyectos': 'Projects',
    'nav.charlas': 'Talks',
    'nav.cv': 'CV',
    'nav.sobreMi': 'About me',
    'nav.contacto': 'Contact',

    'hero.etiqueta': 'Data & AI Specialist · Argentina',
    'hero.titulo': 'I build data and AI platforms that give teams',
    'hero.tituloAcento': 'independence.',
    'hero.bajada': 'I’m Julieta, a former AWS Solutions Architect. I led a data platform for a group of 30+ companies. Today I work on AI at Tapi and build open-source tools for accessible waiting rooms.',
    'hero.verProyectos': 'See projects',
    'hero.verCharlas': 'See talks',
    'hero.descargarCV': 'Choose a CV',
    'hero.torre': 'Tower of blocks with the areas I work in',

    'recorrido.titulo': 'Professional experience',
    'recorrido.intro': 'From full stack to data and AI platforms, from the most recent role to the first.',
    'recorrido.hoy': 'now',

    'mapa.titulo': 'Knowledge map',
    'mapa.intro':
      'How what I know came together: each role added new pieces and reinforced others. Hover or tab through a role or a topic to see its connections.',
    'mapa.label': 'Map connecting each role with the knowledge I used and learned',
    'mapa.lista': 'View the map as a list',
    'mapa.desliza': 'Swipe to see the full map →',

    'proyectos.titulo': 'Writing & research',
    'proyectos.intro': 'Design decisions, experiments and lessons from building and operating data and AI platforms.',
    'proyectos.leer': 'Read the article',
    'proyectos.minutos': 'min read',
    'proyectos.verTodos': 'See all articles',
    'proyectos.vacio': 'The first articles will be here soon.',

    'charlas.titulo': 'Featured speaking',
    'charlas.intro': 'Two talks about the systems we design and the people who depend on them.',
    'charlas.destacadas': 'Featured',
    'charlas.mas': 'More talks and interviews',
    'charlas.ver': 'Watch video',
    'charlas.sinVideo': 'No video published',
    'charlas.cerrar': 'Close video',
    'charlas.modal': 'Talk video',

    'cv.titulo': 'CV',
    'cv.perfil': 'Profile',
    'cv.certificaciones': 'Certification history',
    'cv.temas': 'Topics',
    'cv.descargar': 'Platform engineering · PDF',
    'charlas.invitar': 'Invite me to speak',
    'cv.arquitectura': 'Solutions architecture · PDF',

    'fuera.titulo': 'Away from the keyboard',
    'fuera.favorito': 'Favorite sets',

    'contacto.titulo': 'Building a data or AI platform? Let’s talk.',
    'contacto.bajada':
      'If you are designing a platform, want me to give a talk or just want to compare notes, write to me.',
    'contacto.linkedin': 'Message me on LinkedIn',
    'contacto.email': 'Send me an email',

    'articulo.volver': 'Back to writing',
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
    'site.descripcion': 'Julieta Ansola Berreaute diseña plataformas de datos e IA y herramientas accesibles de código abierto. Ex Solutions Architect en AWS y disertante en AWS re:Invent y TEDx.',
    'site.saltar': 'Saltar al contenido',
    'site.idioma': 'Idioma',
    'site.cambiarIdioma': 'Read in English',

    'nav.label': 'Principal',
    'nav.menu': 'Menú',
    'nav.recorrido': 'Experiencia',
    'nav.proyectos': 'Proyectos',
    'nav.charlas': 'Charlas',
    'nav.cv': 'CV',
    'nav.sobreMi': 'Sobre mí',
    'nav.contacto': 'Contacto',

    'hero.etiqueta': 'Data & AI Specialist · Argentina',
    'hero.titulo': 'Creo plataformas de datos e IA para que los equipos trabajen',
    'hero.tituloAcento': 'con autonomía.',
    'hero.bajada': 'Soy Julieta, ex Solutions Architect en AWS. Lideré una plataforma de datos para un grupo de más de 30 empresas. Hoy trabajo con IA en Tapi y creo herramientas de código abierto para salas de espera accesibles.',
    'hero.verProyectos': 'Ver proyectos',
    'hero.verCharlas': 'Ver charlas',
    'hero.descargarCV': 'Elegir CV',
    'hero.torre': 'Torre de bloques con las áreas en las que trabajo',

    'recorrido.titulo': 'Experiencia profesional',
    'recorrido.intro': 'De full stack a plataformas de datos e IA, del más reciente al primero.',
    'recorrido.hoy': 'hoy',

    'mapa.titulo': 'Mapa de conocimientos',
    'mapa.intro':
      'Cómo se fue armando lo que sé: cada rol sumó piezas nuevas y reforzó otras. Pasá el mouse o navegá con el teclado por un rol o un tema para ver sus conexiones.',
    'mapa.label': 'Mapa que conecta cada rol con los conocimientos que usé y aprendí',
    'mapa.lista': 'Ver el mapa como lista',
    'mapa.desliza': 'Deslizá para ver el mapa completo →',

    'proyectos.titulo': 'Artículos e investigación',
    'proyectos.intro': 'Decisiones de diseño, experimentos y aprendizajes al construir y operar plataformas de datos e IA.',
    'proyectos.leer': 'Leer el artículo',
    'proyectos.minutos': 'min de lectura',
    'proyectos.verTodos': 'Ver todos los artículos',
    'proyectos.vacio': 'Pronto vas a encontrar acá los primeros artículos.',

    'charlas.titulo': 'Charlas destacadas',
    'charlas.intro': 'Dos charlas sobre los sistemas que diseñamos y las personas que dependen de ellos.',
    'charlas.destacadas': 'Destacadas',
    'charlas.mas': 'Más charlas y entrevistas',
    'charlas.ver': 'Ver video',
    'charlas.sinVideo': 'Sin video publicado',
    'charlas.cerrar': 'Cerrar video',
    'charlas.modal': 'Video de la charla',

    'cv.titulo': 'CV',
    'cv.perfil': 'Perfil',
    'cv.certificaciones': 'Historial de certificaciones',
    'cv.temas': 'Temas',
    'cv.descargar': 'Ingeniería de plataformas · PDF',
    'charlas.invitar': 'Invitame a dar una charla',
    'cv.arquitectura': 'Arquitectura de soluciones · PDF',

    'fuera.titulo': 'Fuera del teclado',
    'fuera.favorito': 'Sets favoritos',

    'contacto.titulo': '¿Armando una plataforma de datos o de IA? Hablemos.',
    'contacto.bajada':
      'Si estás diseñando una plataforma, querés que dé una charla o simplemente comparar notas, escribime.',
    'contacto.linkedin': 'Escribime por LinkedIn',
    'contacto.email': 'Mandame un email',

    'articulo.volver': 'Volver a artículos',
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
