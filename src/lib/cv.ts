import { existsSync } from 'node:fs';
import { perfil } from '../data/perfil';

/** true cuando existe el PDF del CV en public/: los botones de descarga aparecen solos. */
export const cvDisponible = existsSync(`public${perfil.cv}`);

/** Nombre con el que se guarda el archivo al descargarlo. */
export const cvNombreArchivo = perfil.cv.split('/').pop()!;
