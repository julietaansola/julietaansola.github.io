import type { Tx } from '../i18n/ui';

/** Datos personales y de contacto usados en varias páginas. */
export const perfil = {
  github: 'https://github.com/julietaansola',
  cvArquitectura: '/Julieta-Ansola-Solutions-Architect.pdf',
  linkedin: 'https://linkedin.com/in/julieta-ansola',
  email: 'julietaansolaberreaute@gmail.com',
  /** Archivo en public/; también es el nombre con el que se descarga. */
  cv: '/Julieta-Ansola-Data-AI-Specialist.pdf',
  resumen: {
    en: 'I work on data and AI at Tapi. Previously I led a federated data platform for a group of 30+ companies at itti, where I helped reduce cloud infrastructure costs by about 45%. At AWS I advised 250+ businesses on cloud and data architecture.',
    es: 'Trabajo en datos e IA en Tapi. En itti lideré una plataforma federada para un grupo de más de 30 empresas y contribuí a reducir cerca de un 45 % los costos de infraestructura cloud. En AWS asesoré a más de 250 empresas.',
  } satisfies Tx,
  certificaciones: [
    'Certified Kubernetes Administrator (2025–2027)',
    'AWS Certified Security – Specialty (2023–2026)',
    'AWS Certified Solutions Architect – Associate (2022–2025)',
    'GitLab Certified Git Associate (2021)',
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
