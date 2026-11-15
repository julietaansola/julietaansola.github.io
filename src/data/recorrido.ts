import type { Color } from '../lib/colores';
import type { Tx } from '../i18n/ui';

export interface Rol {
  /** Identificador estable (lo usa el mapa de conocimientos). */
  clave: string;
  periodo: Tx;
  titulo: string;
  empresa: string;
  color: Color;
  puntos: { en: string[]; es: string[] };
  actual?: boolean;
}

/** Del más nuevo al más viejo. */
export const recorrido: Rol[] = [
  {
    clave: 'tapi-data-ia',
    periodo: { en: 'Nov 2026 — present', es: 'Nov 2026 — hoy' },
    titulo: 'Data and AI Specialist',
    empresa: 'Tapi',
    color: 'signal',
    actual: true,
    puntos: {
      en: [
        'Back at Tapi to work in the data and AI innovation area.',
        'Exploring Generative AI and agent use cases and taking them to production.',
        'A reliable, governed data foundation so those initiatives can scale.',
      ],
      es: [
        'Vuelvo a Tapi para trabajar en el área de datos e innovación con IA.',
        'Exploración y llevada a producción de casos de uso con IA generativa y agentes.',
        'Base de datos confiable y gobernada para que esas iniciativas escalen.',
      ],
    },
  },
  {
    clave: 'itti-lead',
    periodo: { en: 'May 2026 — Nov 2026', es: 'May 2026 — Nov 2026' },
    titulo: 'Data Platform Tech Lead',
    empresa: 'itti',
    color: 'accent',
    puntos: {
      en: [
        'Technical direction of the holding’s data and AI platform: architecture standards and roadmap.',
        'Mentoring and design reviews.',
        'Federated platform model across business units.',
        'Reliability, cost and security of Kubernetes, streaming, MLOps and GenAI.',
      ],
      es: [
        'Dirección técnica de la plataforma de datos e IA del holding: estándares de arquitectura y roadmap.',
        'Mentoría y revisiones de diseño.',
        'Modelo de plataforma federada entre unidades de negocio.',
        'Confiabilidad, costo y seguridad de Kubernetes, streaming, MLOps y GenAI.',
      ],
    },
  },
  {
    clave: 'itti-senior',
    periodo: { en: 'May 2024 — May 2026', es: 'May 2024 — May 2026' },
    titulo: 'Senior Platform Engineer, Data & AI Platforms',
    empresa: 'itti',
    color: 'red',
    puntos: {
      en: [
        'Cloud architect of the data platform for high-volume financial workloads.',
        'Batch and real-time pipelines (Kafka, Kinesis, Spark).',
        'Kubernetes-based platforms for MLOps and GenAI.',
        'Observability with latency, tokens and cost per feature.',
        'Automated evaluation tied to deployment.',
        'Self-service environments.',
      ],
      es: [
        'Arquitecta cloud de la plataforma de datos para cargas financieras de gran volumen.',
        'Pipelines batch y en tiempo real (Kafka, Kinesis, Spark).',
        'Plataformas sobre Kubernetes para MLOps y GenAI.',
        'Observabilidad con latencia, tokens y costo por funcionalidad.',
        'Evaluación automática atada al despliegue.',
        'Entornos de autoservicio.',
      ],
    },
  },
  {
    clave: 'aws-sa',
    periodo: { en: 'Sep 2022 — Jun 2024', es: 'Sep 2022 — Jun 2024' },
    titulo: 'Solutions Architect, Cloud & Data Platforms',
    empresa: 'Amazon Web Services',
    color: 'green',
    puntos: {
      en: [
        'Technical advisor to 250+ SMB accounts in Argentina, Uruguay and Paraguay.',
        'Architectures for data lakes, streaming, analytics and ML.',
        'Golden paths for Kubernetes and DevOps.',
        'Monitoring, cost and LLM benchmarking.',
      ],
      es: [
        'Asesora técnica de más de 250 cuentas pyme en Argentina, Uruguay y Paraguay.',
        'Arquitecturas de data lakes, streaming, analítica y ML.',
        'Golden paths para Kubernetes y DevOps.',
        'Monitoreo, costos y comparación de LLMs.',
      ],
    },
  },
  {
    clave: 'tapi-devops',
    periodo: { en: 'Apr 2021 — Sep 2022', es: 'Abr 2021 — Sep 2022' },
    titulo: 'DevOps Engineer',
    empresa: 'Tapi',
    color: 'ink',
    puntos: {
      en: [
        'CI/CD and infrastructure as code for cloud-native systems on Kubernetes.',
        'More reliable deployments through automation and standardized monitoring.',
      ],
      es: [
        'CI/CD e infraestructura como código para sistemas cloud-native sobre Kubernetes.',
        'Despliegues más confiables con automatización y monitoreo estandarizado.',
      ],
    },
  },
  {
    clave: 'fullstack',
    periodo: { en: '2018 — 2021', es: '2018 — 2021' },
    titulo: 'Full Stack Engineer',
    empresa: 'Cooperativa Obrera / Saber Beber',
    color: 'signal',
    puntos: {
      en: [
        'Web applications in React, Node.js, Python and PHP.',
        'Early DevOps initiatives and cloud migration.',
      ],
      es: [
        'Aplicaciones web en React, Node.js, Python y PHP.',
        'Primeras iniciativas de DevOps y migración a la nube.',
      ],
    },
  },
];
