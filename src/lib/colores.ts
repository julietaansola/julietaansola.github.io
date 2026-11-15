/** Colores de pieza disponibles. El amarillo siempre lleva texto en tinta. */
export const COLORES = ['accent', 'signal', 'red', 'green', 'ink', 'paper'] as const;
export type Color = (typeof COLORES)[number];

/** Color de texto con contraste AA sobre cada fondo de pieza. */
export const textoSobre: Record<Color, string> = {
  accent: 'var(--paper)',
  red: 'var(--paper)',
  green: 'var(--paper)',
  ink: 'var(--paper)',
  signal: 'var(--ink)',
  paper: 'var(--ink)',
};
