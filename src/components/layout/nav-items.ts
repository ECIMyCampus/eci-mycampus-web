import { Calendar, Compass, GraduationCap, Home, MapPin, User, type LucideIcon } from 'lucide-react';
import type { SessionStatus } from '../../lib/session/session';

export interface NavItem {
  label: string;
  /** Etiqueta corta para la barra inferior del celular. */
  shortLabel: string;
  href: string;
  icon: LucideIcon;
}

/** En «/»: quien tiene sesión ve el radar; quien no, la portada del campus. */
const RADAR: NavItem = { label: 'Radar en vivo', shortLabel: 'Radar', href: '/', icon: Compass };
const GUEST_HOME: NavItem = { label: 'Inicio', shortLabel: 'Inicio', href: '/', icon: Home };

/** Lo que ve toda persona, con o sin sesión: información del campus. */
const MAP: NavItem = { label: 'Mapa del campus', shortLabel: 'Mapa', href: '/mapa', icon: MapPin };
const CAREERS: NavItem = { label: 'Carreras', shortLabel: 'Carreras', href: '/carreras', icon: GraduationCap };

/** Solo la comunidad con sesión: agenda y perfil. */
const AGENDA: NavItem = { label: 'Mi agenda', shortLabel: 'Agenda', href: '/mis-eventos', icon: Calendar };
const PROFILE: NavItem = { label: 'Perfil', shortLabel: 'Perfil', href: '/perfil', icon: User };

/**
 * Navegación principal: una sola lista para la barra superior y la inferior.
 * El invitado (y mientras se consulta la sesión) solo ve información del campus: ni radar, ni agenda
 * ni perfil, que son de la comunidad. Mientras se consulta la sesión no se muestran los de la
 * comunidad para que, si no hay sesión, no aparezcan y desaparezcan.
 */
export function navItemsFor(status: SessionStatus): NavItem[] {
  if (status === 'authenticated') return [RADAR, MAP, CAREERS, AGENDA, PROFILE];
  return [GUEST_HOME, MAP, CAREERS];
}

/** La raíz solo está activa en "/"; las demás también en sus subrutas. */
export const isActivePath = (pathname: string | null, href: string): boolean =>
  href === '/' ? pathname === '/' : pathname === href || Boolean(pathname?.startsWith(`${href}/`));
