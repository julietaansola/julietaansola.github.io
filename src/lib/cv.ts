import { existsSync } from 'node:fs';

/** true cuando existe public/cv.pdf: los botones de descarga aparecen solos. */
export const cvDisponible = existsSync('public/cv.pdf');
