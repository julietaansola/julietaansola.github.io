import type { Tx } from '../i18n/ui';

/** Datos personales y de contacto usados en varias páginas. */
export const perfil = {
  linkedin: 'https://linkedin.com/in/julieta-ansola',
  email: 'julietaansolaberreaute@gmail.com',
  /** Archivo en public/; también es el nombre con el que se descarga. */
  cv: '/Julieta-Ansola-Data-AI-Specialist.pdf',
  resumen: {
    en: 'Over eight years in platform engineering, DevOps and cloud infrastructure. I specialize in Kubernetes-based platforms, large-scale and real-time data processing, deployment automation, observability and AI infrastructure. I led the technical direction of a data and AI platform serving the companies of a financial holding, and as an AWS Solutions Architect I advised more than 250 companies.',
    es: 'Más de ocho años en ingeniería de plataforma, DevOps e infraestructura cloud. Me especializo en plataformas sobre Kubernetes, procesamiento de datos a gran escala y en tiempo real, automatización de despliegues, observabilidad e infraestructura de IA. Lideré la dirección técnica de una plataforma de datos e IA para las empresas de un holding financiero y, como Solutions Architect en AWS, asesoré a más de 250 empresas.',
  } satisfies Tx,
  certificaciones: [
    'Certified Kubernetes Administrator (CKA)',
    'AWS Certified Security – Specialty',
    'AWS Certified Solutions Architect – Associate',
    'GitLab Certified Git Associate',
    'AWS Community Builder',
  ],
  temas: [
    { en: 'Data platforms', es: 'Plataformas de datos' },
    'Kafka',
    'Spark',
    'Kubernetes',
    'MLOps',
    'LLMOps',
    { en: 'GenAI and agents', es: 'GenAI y agentes' },
    { en: 'Observability', es: 'Observabilidad' },
    'Terraform',
    'AWS',
    'Python',
    'FinOps',
  ] as (Tx | string)[],
  fueraDelTeclado: {
    titular: { en: 'I’m a LEGO fan.', es: 'Soy fanática de LEGO.' } satisfies Tx,
    anecdota: {
      en: 'Building is how I disconnect: following a manual step by step, watching every piece find its place and ending up with something that used to be a pile of loose bags. It’s a lot like building platforms, minus the 3 a.m. alerts.',
      es: 'Armar es mi forma de desconectar: seguir un manual paso a paso, ver cómo cada pieza encuentra su lugar y terminar con algo que antes eran bolsitas sueltas. Se parece bastante a construir plataformas, pero sin alertas a las tres de la mañana.',
    } satisfies Tx,
    setFavorito: {
      en: 'The whole Botanicals series and Star Wars',
      es: 'Toda la serie Botanicals y Star Wars',
    } satisfies Tx,
  },
};
