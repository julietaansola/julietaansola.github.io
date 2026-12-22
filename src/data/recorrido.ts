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
        'Develop generative AI and agent use cases with product teams.',
        'Define how to evaluate quality, cost and reliability before and after release.',
      ],
      es: [
        'Desarrollo casos de IA generativa y agentes con equipos de producto.',
        'Defino cómo medir calidad, costo y confiabilidad antes y después del despliegue.',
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
        'Led the data platform for a holding of 30+ companies, with shared standards and ownership by domain.',
        'Guided design reviews and mentoring. At itti, helped reduce cloud infrastructure costs by about 45%.',
      ],
      es: [
        'Lideré la plataforma de un grupo de más de 30 empresas con estándares comunes y responsabilidad por dominio.',
        'Coordiné revisiones de diseño y mentorías. En itti ayudé a reducir cerca del 45 % del costo de infraestructura cloud.',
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
        'Built a self-service platform with Terraform and GitOps that cut infrastructure requests from days to minutes.',
        'Operated financial data pipelines with Kafka, Kinesis and Spark, and ML workloads on Kubernetes.',
      ],
      es: [
        'Creé una plataforma con Terraform y GitOps que redujo las solicitudes de infraestructura de días a minutos.',
        'Operé pipelines financieros con Kafka, Kinesis y Spark, y cargas de ML en Kubernetes.',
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
        'Advised 250+ businesses in Argentina, Uruguay and Paraguay on analytics, machine learning and cloud infrastructure.',
        'Designed reusable Kubernetes deployment patterns and cost monitoring.',
      ],
      es: [
        'Asesoré a más de 250 empresas de Argentina, Uruguay y Paraguay sobre analítica, aprendizaje automático e infraestructura cloud.',
        'Diseñé patrones reutilizables para desplegar en Kubernetes y monitorear costos.',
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
        'Automated Kubernetes releases with CI/CD and standardized monitoring and alerting.',
      ],
      es: [
        'Automaticé despliegues en Kubernetes con CI/CD y estandaricé el monitoreo y las alertas.',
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
        'Built web applications and helped move services to the cloud.',
      ],
      es: [
        'Desarrollé aplicaciones web y participé en la migración de servicios a la nube.',
      ],
    },
  },
];
