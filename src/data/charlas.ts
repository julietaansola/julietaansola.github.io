import type { Tx } from '../i18n/ui';

export type TipoCharla = 'charla' | 'entrevista';
export const tiposCharla: Record<TipoCharla, Tx> = {
  charla: { en: 'Talk', es: 'Charla' },
  entrevista: { en: 'Interview', es: 'Entrevista' },
};

export interface Charla {
  /** Título original de la charla (no se traduce). */
  titulo: string;
  evento: string;
  anio?: number;
  tipo: TipoCharla;
  /** URL de YouTube tal cual (se respeta el parámetro t=). */
  video?: string;
  destacada?: boolean;
  resumen?: Tx;
}

export const charlas: Charla[] = [
  {
    titulo: '¿Cómo te das cuenta de que está lloviendo?',
    evento: 'TEDx Viedma',
    resumen: {
      en: 'How do you notice the rain without hearing it? A personal account of hearing loss and the signals we take for granted.',
      es: '¿Cómo notás la lluvia sin oírla? Una mirada personal sobre la hipoacusia y las señales que damos por sentadas.',
    },
    tipo: 'charla',
    video: 'https://www.youtube.com/watch?v=s_DcPG9N9-4&t=11s',
    destacada: true,
  },
  {
    titulo: "iTTi's Cross-Company Data Mesh Blueprint with Amazon SageMaker",
    evento: 'AWS re:Invent',
    resumen: {
      en: 'How we built a data mesh across companies with Amazon SageMaker and divided responsibility between platform and domain teams.',
      es: 'Cómo diseñamos un data mesh para varias empresas con Amazon SageMaker y repartimos responsabilidades entre la plataforma y los dominios.',
    },
    anio: 2025,
    tipo: 'charla',
    video: 'https://www.youtube.com/watch?v=2t1X2Wp5qZM&t=238s',
    destacada: true,
  },
  {
    titulo: 'Rompiendo silos: la construcción de una plataforma federada',
    evento: 'Tech4Impact by NaranjaX',
    tipo: 'charla',
    video: 'https://www.youtube.com/watch?v=EMtc_aK1P10',
  },
  {
    titulo: 'Evolución de la plataforma hacia una infraestructura AI-Ready',
    evento: 'Tech4Impact by NaranjaX',
    tipo: 'charla',
    video: 'https://www.youtube.com/watch?v=puVvdKnfX1g',
  },
  {
    titulo: 'La Venganza de los Nerds: Soluciones IT',
    evento: 'La Venganza de los Nerds',
    anio: 2023,
    tipo: 'entrevista',
    video: 'https://www.youtube.com/watch?v=R5H9ZRz9QQM',
  },
];
