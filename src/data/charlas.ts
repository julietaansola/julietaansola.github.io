export interface Charla {
  titulo: string;
  evento: string;
  anio?: number;
  tipo: 'Charla' | 'Keynote' | 'Entrevista' | 'Panel' | 'Meetup';
  /** URL de YouTube tal cual (se respeta el parámetro t=). Vacío si no hay video. */
  video?: string;
  destacada?: boolean;
}

/**
 * Para completar: reemplazá cada "[PENDIENTE: …]" por el dato real.
 * Las destacadas (TEDx y re:Invent) todavía no tienen video asignado:
 * si alguno de los videos de la lista es una de ellas, mové la URL y
 * borrá la entrada duplicada.
 */
export const charlas: Charla[] = [
  {
    titulo: '[PENDIENTE: título de la charla TEDx]',
    evento: 'TEDx',
    tipo: 'Charla',
    destacada: true,
  },
  {
    titulo: '[PENDIENTE: título de la charla en re:Invent]',
    evento: 'AWS re:Invent 2025',
    anio: 2025,
    tipo: 'Charla',
    destacada: true,
  },
  {
    titulo: 'Rompiendo silos: la construcción de una plataforma federada',
    evento: 'Tech4Impact by NaranjaX',
    tipo: 'Charla',
  },
  {
    titulo: 'La Venganza de los Nerds: Soluciones IT',
    evento: 'La Venganza de los Nerds',
    anio: 2023,
    tipo: 'Entrevista',
    video: 'https://www.youtube.com/watch?v=2t1X2Wp5qZM&t=236s',
  },
  {
    titulo: '[PENDIENTE: título]',
    evento: '[PENDIENTE: evento]',
    tipo: 'Charla',
    video: 'https://www.youtube.com/watch?v=s_DcPG9N9-4&t=11s',
  },
  {
    titulo: '[PENDIENTE: título]',
    evento: '[PENDIENTE: evento]',
    tipo: 'Charla',
    video: 'https://www.youtube.com/watch?v=puVvdKnfX1g',
  },
  {
    titulo: '[PENDIENTE: título]',
    evento: '[PENDIENTE: evento]',
    tipo: 'Charla',
    video: 'https://www.youtube.com/watch?v=EMtc_aK1P10&t=555s',
  },
  {
    titulo: '[PENDIENTE: título]',
    evento: '[PENDIENTE: evento]',
    tipo: 'Charla',
    video: 'https://www.youtube.com/watch?v=R5H9ZRz9QQM&t=422s',
  },
];
