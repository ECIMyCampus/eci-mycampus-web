'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { User } from 'lucide-react';
import { getInitials } from '../../lib/auth/labels';
import { withReturnTo } from '../../lib/auth/redirect';
import { useSession } from '../../lib/session/session';
import { cn } from '../../lib/utils';
import { Button } from '../ui/Button';
import { Wordmark } from '../brand/Wordmark';
import { SCHOOL_NAME, SchoolLogo } from '../brand/SchoolLogo';
import { isActivePath, navItemsFor } from './nav-items';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { status, user } = useSession();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-line bg-canvas">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Link href="/" className="flex shrink-0 items-center gap-2.5 rounded-control" aria-label="ECI MyCampus, inicio">
            <Wordmark className="text-[15px]" />
          </Link>
          {/* El logo de la Escuela va al lado del de la aplicación y lleva a su sitio. */}
          <span aria-hidden="true" className="h-7 w-px shrink-0 bg-line-strong" />
          <a
            href="https://www.escuelaing.edu.co"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${SCHOOL_NAME} (se abre en una pestaña nueva)`}
            className="flex shrink-0 items-center rounded-control opacity-90 transition-opacity duration-fast ease-out hover:opacity-100"
          >
            <SchoolLogo className="h-9 sm:h-10" priority />
          </a>
        </div>

        {/* Navegación de escritorio. En celular la reemplaza la barra inferior. */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
          {navItemsFor(status)
            .filter((item) => item.href !== '/perfil')
            .map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'rounded-control px-3 py-1.5 text-sm font-medium transition-colors duration-fast ease-out',
                  active ? 'bg-surface-raised text-ink' : 'text-ink-muted hover:text-ink',
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mientras se consulta la sesión se reserva el espacio, para que la barra no salte. */}
        {status === 'loading' ? (
          <span aria-hidden="true" className="h-9 w-28 rounded-control bg-surface-raised" />
        ) : user ? (
          <Button href="/perfil" variant="secondary" size="sm" aria-label={`Mi perfil, ${user.fullName}`}>
            <span
              aria-hidden="true"
              className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white"
            >
              {getInitials(user.fullName)}
            </span>
            <span className="hidden max-w-[10rem] truncate sm:inline">{user.fullName.split(/\s+/)[0]}</span>
          </Button>
        ) : (
          <Button href={withReturnTo('/login', pathname)} variant="secondary" size="sm">
            <User className="h-4 w-4" aria-hidden="true" />
            Acceder
          </Button>
        )}
      </div>
    </header>
  );
};
