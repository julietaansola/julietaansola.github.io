/** Une rutas respetando `base` (por si el sitio se mueve a un subdirectorio). */
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export function youtubeId(href: string): { id: string; start: number } {
  const u = new URL(href);
  const id = u.searchParams.get('v') ?? u.pathname.split('/').pop() ?? '';
  const t = u.searchParams.get('t') ?? '0';
  return { id, start: parseInt(t, 10) || 0 };
}
