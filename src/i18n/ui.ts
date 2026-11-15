/**
 * Textos de interfaz. Español es el idioma por defecto; para sumar inglés,
 * completá `en` y creá las páginas en src/pages/en/ (ver README).
 */
export const idiomas = { es: 'Español', en: 'English' } as const;
export const idiomaPorDefecto = 'es';
export type Idioma = keyof typeof idiomas;

export const ui = {
  es: {
    'site.nombre': 'Julieta Ansola',
    'site.nombreCompleto': 'Julieta Ansola Berreaute',
    'site.descripcion':
      'Julieta Ansola Berreaute, Data and AI Specialist en Buenos Aires. Plataformas de datos e IA: streaming, Kubernetes, MLOps y GenAI en producción.',
    'site.saltar': 'Saltar al contenido',

    'nav.label': 'Principal',
    'nav.menu': 'Menú',
    'nav.recorrido': 'Recorrido',
    'nav.proyectos': 'Proyectos',
    'nav.charlas': 'Charlas',
    'nav.cv': 'CV',
    'nav.sobreMi': 'Sobre mí',
    'nav.contacto': 'Contacto',

    'hero.etiqueta': 'Data & AI platforms · Buenos Aires',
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
    'fuera.favorito': 'Set favorito',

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

    'footer.hecho': 'Hecho con bloques, Astro y mucho café.',
    'footer.rss': 'RSS',
    'footer.arriba': 'Volver arriba',

    '404.titulo': 'Esta pieza no está en la caja.',
    '404.bajada': 'La página que buscás no existe o cambió de lugar.',
    '404.volver': 'Volver al inicio',
  },
  en: {
    // Completar al sumar inglés. Las claves faltantes caen al español.
    'site.saltar': 'Skip to content',
    'nav.menu': 'Menu',
  },
} as const;

type Clave = keyof (typeof ui)[typeof idiomaPorDefecto];

export function getIdioma(url: URL): Idioma {
  const [, primero] = url.pathname.split('/');
  return primero in idiomas ? (primero as Idioma) : idiomaPorDefecto;
}

export function useTranslations(lang: Idioma = idiomaPorDefecto) {
  return function t(clave: Clave): string {
    const dic = ui[lang] as Partial<Record<Clave, string>>;
    return dic[clave] ?? ui[idiomaPorDefecto][clave];
  };
}
