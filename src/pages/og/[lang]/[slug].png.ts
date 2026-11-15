/**
 * Imágenes Open Graph (1200×630) en estilo bloques, generadas en el build
 * con satori (HTML → SVG) y sharp (SVG → PNG).
 */
import { readFile } from 'node:fs/promises';
import type { APIRoute, GetStaticPaths } from 'astro';
import satori from 'satori';
import sharp from 'sharp';
import { getArticulos, slugDe } from '../../../lib/articulos';
import { ui, listaIdiomas } from '../../../i18n/ui';

const C = {
  paper: '#FFFFFF',
  ink: '#16161D',
  muted: '#4B4B57',
  accent: '#1D5BD8',
  signal: '#FFCC00',
  red: '#D92B2B',
  green: '#15803D',
} as const;
const sobre = (c: string) => (c === C.signal || c === C.paper ? C.ink : C.paper);

interface Props {
  titulo: string;
  etiqueta: string;
  color: string;
}

export const getStaticPaths = (async () => {
  const rutas = await Promise.all(
    listaIdiomas.map(async (lang) => {
      const articulos = await getArticulos(lang);
      return [
        {
          params: { lang, slug: 'home' },
          props: {
            titulo: `${ui[lang]['hero.titulo']} ${ui[lang]['hero.tituloAcento']}`,
            etiqueta: ui[lang]['hero.etiqueta'],
            color: C.accent,
          },
        },
        ...articulos.map((a) => ({
          params: { lang, slug: slugDe(a) },
          props: {
            titulo: a.data.title,
            etiqueta: `${a.data.category} · ${a.data.readingTime} min`,
            color: C[a.data.color],
          },
        })),
      ];
    }),
  );
  return rutas.flat();
}) satisfies GetStaticPaths;

const fuente = (pkg: string, archivo: string) =>
  readFile(`node_modules/@fontsource/${pkg}/files/${archivo}`);

// Nodo para satori sin JSX
type Nodo = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Nodo => ({
  type,
  props: { style, children },
});

const bloque = (w: number, hgt: number, bg: string, label = ''): Nodo =>
  h(
    'div',
    {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: w,
      height: hgt,
      background: bg,
      color: sobre(bg),
      border: `5px solid ${C.ink}`,
      borderRadius: 16,
      boxShadow: `8px 8px 0 ${C.ink}`,
      fontFamily: 'Rubik',
      fontWeight: 600,
      fontSize: 26,
      letterSpacing: '-0.02em',
    },
    label,
  );

export const GET: APIRoute<Props> = async ({ props, params }) => {
  const [rubik600, rubik700, manrope700] = await Promise.all([
    fuente('rubik', 'rubik-latin-600-normal.woff'),
    fuente('rubik', 'rubik-latin-700-normal.woff'),
    fuente('manrope', 'manrope-latin-700-normal.woff'),
  ]);

  const tamTitulo = props.titulo.length > 70 ? 54 : props.titulo.length > 45 ? 62 : 72;

  const arbol = h(
    'div',
    {
      // satori trata el tamaño como content-box: se restan padding y borde
      width: 1200 - 128,
      height: 630 - 112 - 24,
      display: 'flex',
      background: C.paper,
      borderTop: `24px solid ${props.color}`,
      padding: '56px 64px',
      fontFamily: 'Manrope',
      color: C.ink,
    },
    [
      // Columna de texto
      h('div', { display: 'flex', flexDirection: 'column', flexGrow: 1, flexShrink: 1, flexBasis: 0, minWidth: 0, height: '100%', paddingRight: 40 }, [
        h(
          'div',
          {
            display: 'flex',
            alignSelf: 'flex-start',
            padding: '10px 16px',
            background: C.signal,
            border: `4px solid ${C.ink}`,
            borderRadius: 10,
            fontWeight: 700,
            fontSize: 22,
            letterSpacing: '0.07em',
            textTransform: 'uppercase',
          },
          props.etiqueta,
        ),
        h(
          'div',
          {
            display: 'flex',
            marginTop: 36,
            fontFamily: 'Rubik',
            fontWeight: 600,
            fontSize: tamTitulo,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
          },
          props.titulo,
        ),
        h('div', { display: 'flex', alignItems: 'center', marginTop: 'auto', gap: 20 }, [
          // Monograma
          h(
            'div',
            {
              display: 'flex',
              position: 'relative',
              alignItems: 'center',
              justifyContent: 'center',
              width: 76,
              height: 76,
              background: C.signal,
              border: `5px solid ${C.ink}`,
              borderRadius: 16,
              boxShadow: `5px 5px 0 ${C.ink}`,
              fontFamily: 'Rubik',
              fontWeight: 700,
              fontSize: 36,
              letterSpacing: '-0.05em',
            },
            [
              h('div', { display: 'flex', marginLeft: -6, marginTop: 4 }, 'ja'),
              h(
                'div',
                {
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  width: 16,
                  height: 16,
                  borderRadius: 999,
                  background: C.red,
                  border: `3px solid ${C.ink}`,
                },
                '',
              ),
            ],
          ),
          h(
            'div',
            { display: 'flex', fontFamily: 'Rubik', fontWeight: 600, fontSize: 32, letterSpacing: '-0.03em' },
            ui.es['site.nombreCompleto'],
          ),
        ]),
      ]),
      // Torre de bloques
      h(
        'div',
        { display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', width: 340, flexShrink: 0, height: '100%', gap: 14, paddingBottom: 8 },
        [
          h('div', { display: 'flex', justifyContent: 'center', paddingLeft: 100 }, [bloque(120, 80, C.signal, 'GenAI')]),
          h('div', { display: 'flex', gap: 12, paddingLeft: 50 }, [
            bloque(130, 80, C.accent, 'MLOps'),
            bloque(130, 80, C.red, params.lang === 'es' ? 'Agentes' : 'Agents'),
          ]),
          h('div', { display: 'flex', gap: 12 }, [
            bloque(100, 80, C.green),
            bloque(100, 80, C.signal),
            bloque(100, 80, props.color === C.signal ? C.accent : props.color),
          ]),
          bloque(324, 80, C.ink, 'Kubernetes · Cloud'),
        ],
      ),
    ],
  );

  const svg = await satori(arbol as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Rubik', data: rubik600, weight: 600, style: 'normal' },
      { name: 'Rubik', data: rubik700, weight: 700, style: 'normal' },
      { name: 'Manrope', data: manrope700, weight: 700, style: 'normal' },
    ],
  });
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
