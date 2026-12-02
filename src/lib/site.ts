/** Dirección pública de la aplicación, para enlaces absolutos (mapa del sitio, etiquetas para compartir). */
export function siteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  return (configured || 'http://localhost:3000').replace(/\/+$/, '');
}

/** Páginas que sí deben salir en buscadores: lo público del campus. Los eventos son de la comunidad y no salen. */
export const PUBLIC_PATHS = ['/', '/mapa', '/carreras', '/privacidad'] as const;

/** Rutas que no deben indexarse ni recorrerse: son de la persona, de la comunidad (eventos) o dependen de su sesión. */
export const PRIVATE_PATHS = ['/perfil', '/mis-eventos', '/eventos', '/login', '/bienvenida'] as const;
