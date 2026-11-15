import type { Color } from '../lib/colores';
import type { Tx } from '../i18n/ui';

/**
 * Mapa de conocimientos: qué temas usé y aprendí en cada rol.
 * Para sumar un tema: agregalo en `temas` y referencialo en `conexiones`.
 */
export const areas = [
  { id: 'dev', nombre: { en: 'Development', es: 'Desarrollo' }, color: 'ink' },
  { id: 'infra', nombre: { en: 'Infra & cloud', es: 'Infra y cloud' }, color: 'accent' },
  { id: 'datos', nombre: { en: 'Data', es: 'Datos' }, color: 'green' },
  { id: 'ia', nombre: { en: 'AI', es: 'IA' }, color: 'red' },
  { id: 'lider', nombre: { en: 'Platform & leadership', es: 'Plataforma y liderazgo' }, color: 'signal' },
] as const satisfies readonly { id: string; nombre: Tx; color: Color }[];

export type AreaId = (typeof areas)[number]['id'];

export const temas: { id: string; nombre: Tx | string; area: AreaId }[] = [
  { id: 'web', nombre: 'React · Node.js', area: 'dev' },
  { id: 'python', nombre: 'Python', area: 'dev' },
  { id: 'sql', nombre: 'PostgreSQL · MySQL', area: 'dev' },
  { id: 'nube', nombre: { en: 'Cloud migration', es: 'Migración a la nube' }, area: 'infra' },
  { id: 'cicd', nombre: 'CI/CD', area: 'infra' },
  { id: 'iac', nombre: 'Terraform · IaC', area: 'infra' },
  { id: 'k8s', nombre: 'Kubernetes', area: 'infra' },
  { id: 'aws', nombre: 'AWS', area: 'infra' },
  { id: 'seguridad', nombre: { en: 'Security', es: 'Seguridad' }, area: 'infra' },
  { id: 'obs', nombre: { en: 'Observability', es: 'Observabilidad' }, area: 'infra' },
  { id: 'finops', nombre: 'FinOps', area: 'infra' },
  { id: 'lake', nombre: 'Data lakes', area: 'datos' },
  { id: 'streaming', nombre: 'Streaming', area: 'datos' },
  { id: 'spark', nombre: 'Spark', area: 'datos' },
  { id: 'analitica', nombre: { en: 'Analytics', es: 'Analítica' }, area: 'datos' },
  { id: 'gobierno', nombre: { en: 'Data governance', es: 'Gobierno de datos' }, area: 'datos' },
  { id: 'ml', nombre: 'Machine learning', area: 'ia' },
  { id: 'mlops', nombre: 'MLOps', area: 'ia' },
  { id: 'genai', nombre: 'GenAI', area: 'ia' },
  { id: 'evals', nombre: { en: 'LLM evaluation', es: 'Evaluación de LLMs' }, area: 'ia' },
  { id: 'agentes', nombre: { en: 'Agents', es: 'Agentes' }, area: 'ia' },
  { id: 'clientes', nombre: { en: 'Understanding the customer', es: 'Entender al cliente' }, area: 'lider' },
  { id: 'golden', nombre: 'Golden paths', area: 'lider' },
  { id: 'idp', nombre: { en: 'Self-service / IDP', es: 'Autoservicio / IDP' }, area: 'lider' },
  { id: 'federada', nombre: { en: 'Federated platform', es: 'Plataforma federada' }, area: 'lider' },
  { id: 'roadmap', nombre: { en: 'Architecture & roadmap', es: 'Arquitectura y roadmap' }, area: 'lider' },
  { id: 'mentoria', nombre: { en: 'Mentoring', es: 'Mentoría' }, area: 'lider' },
];

/** Etiqueta corta de cada rol en el mapa (clave de recorrido.ts → texto). */
export const rolesCortos: Record<string, { nombre: string; anio: Tx | string }> = {
  fullstack: { nombre: 'Full Stack', anio: '2018' },
  'tapi-devops': { nombre: 'DevOps', anio: '2021' },
  'aws-sa': { nombre: 'Solutions Architect', anio: '2022' },
  'itti-senior': { nombre: 'Senior Platform', anio: '2024' },
  'itti-lead': { nombre: 'Tech Lead', anio: '2026' },
  'tapi-data-ia': { nombre: 'Data & AI', anio: { en: 'now', es: 'hoy' } },
};

export const conexiones: Record<string, string[]> = {
  fullstack: ['web', 'python', 'sql', 'nube', 'cicd'],
  'tapi-devops': ['cicd', 'iac', 'k8s', 'obs', 'python'],
  'aws-sa': ['aws', 'clientes', 'lake', 'streaming', 'analitica', 'ml', 'golden', 'k8s', 'obs', 'finops', 'evals', 'seguridad'],
  'itti-senior': ['k8s', 'aws', 'iac', 'streaming', 'spark', 'lake', 'mlops', 'genai', 'evals', 'agentes', 'obs', 'finops', 'idp'],
  'itti-lead': ['roadmap', 'mentoria', 'federada', 'gobierno', 'seguridad', 'finops', 'k8s', 'mlops', 'genai'],
  'tapi-data-ia': ['genai', 'agentes', 'gobierno', 'analitica', 'roadmap', 'clientes'],
};
