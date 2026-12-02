'use client';

import React, { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { withReturnTo } from '../../lib/auth/redirect';
import { useSession } from '../../lib/session/session';
import { Skeleton } from '../ui/Card';

/** Hueco neutro mientras se decide si hay sesión: no se dibuja ni se pide nada de la pantalla protegida. */
function Waiting() {
  return (
    <div role="status" aria-label="Cargando" className="mx-auto max-w-5xl space-y-6 px-4 py-10 sm:px-6">
      <Skeleton className="h-5 w-32" />
      <Skeleton className="h-10 w-3/4" />
      <Skeleton className="h-40 w-full" />
    </div>
  );
}

/**
 * Guardia de las pantallas de la comunidad. Los eventos son exclusivos de quien tiene sesión:
 * un invitado va a `/login?volver=<ruta>` y regresa a esta pantalla al terminar. Los hijos solo
 * se montan con sesión, así que no piden datos de eventos sin ella.
 */
export function RequireSession({ children, returnTo }: { children: React.ReactNode; returnTo?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const { status } = useSession();
  const destination = returnTo ?? pathname;

  useEffect(() => {
    if (status === 'anonymous') router.replace(withReturnTo('/login', destination));
  }, [status, destination, router]);

  return status === 'authenticated' ? <>{children}</> : <Waiting />;
}
