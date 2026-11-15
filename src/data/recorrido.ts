import type { Color } from '../lib/colores';

export interface Rol {
  /** Identificador estable (lo usa el mapa de conocimientos). */
  clave: string;
  periodo: string;
  titulo: string;
  empresa: string;
  color: Color;
  /** Puntos del detalle. Usá "[PENDIENTE: …]" para lo que falte completar. */
  puntos: string[];
  actual?: boolean;
}

/** Del más nuevo al más viejo. */
export const recorrido: Rol[] = [
  {
    periodo: 'Nov 2026 — hoy',
    clave: 'tapi-data-ia',
    titulo: 'Data and AI Specialist',
    empresa: 'Tapi',
    color: 'signal',
    actual: true,
    puntos: [
      'Vuelvo a Tapi para trabajar en el área de datos e innovación con IA.',
      'Exploración y llevada a producción de casos de uso con IA generativa y agentes.',
      'Base de datos confiable y gobernada para que esas iniciativas escalen.',
    ],
  },
  {
    periodo: 'May 2026 — Nov 2026',
    clave: 'itti-lead',
    titulo: 'Data Platform Tech Lead',
    empresa: 'itti',
    color: 'accent',
    puntos: [
      'Dirección técnica de la plataforma de datos e IA del holding: estándares de arquitectura y roadmap.',
      'Mentoría y revisiones de diseño.',
      'Modelo de plataforma federada entre unidades de negocio.',
      'Confiabilidad, costo y seguridad de Kubernetes, streaming, MLOps y GenAI.',
    ],
  },
  {
    periodo: 'May 2024 — May 2026',
    clave: 'itti-senior',
    titulo: 'Senior Platform Engineer, Data & AI Platforms',
    empresa: 'itti',
    color: 'red',
    puntos: [
      'Arquitecta cloud de la plataforma de datos para cargas financieras de gran volumen.',
      'Pipelines batch y en tiempo real (Kafka, Kinesis, Spark).',
      'Plataformas sobre Kubernetes para MLOps y GenAI.',
      'Observabilidad con latencia, tokens y costo por funcionalidad.',
      'Evaluación automática atada al despliegue.',
      'Entornos de autoservicio.',
    ],
  },
  {
    periodo: 'Sep 2022 — Jun 2024',
    clave: 'aws-sa',
    titulo: 'Solutions Architect, Cloud & Data Platforms',
    empresa: 'Amazon Web Services',
    color: 'green',
    puntos: [
      'Asesora técnica de más de 250 cuentas pyme en Argentina, Uruguay y Paraguay.',
      'Arquitecturas de data lakes, streaming, analítica y ML.',
      'Golden paths para Kubernetes y DevOps.',
      'Monitoreo, costos y comparación de LLMs.',
    ],
  },
  {
    periodo: 'Abr 2021 — Sep 2022',
    clave: 'tapi-devops',
    titulo: 'DevOps Engineer',
    empresa: 'Tapi',
    color: 'ink',
    puntos: [
      'CI/CD e infraestructura como código para sistemas cloud-native sobre Kubernetes.',
      'Despliegues más confiables con automatización y monitoreo estandarizado.',
    ],
  },
  {
    periodo: '2018 — 2021',
    clave: 'fullstack',
    titulo: 'Full Stack Engineer',
    empresa: 'Cooperativa Obrera / Saber Beber',
    color: 'signal',
    puntos: [
      'Aplicaciones web en React, Node.js, Python y PHP.',
      'Primeras iniciativas de DevOps y migración a la nube.',
    ],
  },
];
