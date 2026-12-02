'use client';

import React from 'react';
import { useSession } from '../../lib/session/session';
import { Skeleton } from '../ui/Card';
import { GuestLanding } from './GuestLanding';
import { MemberHome } from './MemberHome';

/** Hueco neutro mientras se consulta la sesión: no se muestra ni la portada ni el radar para que no parpadee. */
function HomeLoading() {
  return (
    <div role="status" aria-label="Cargando" className="mx-auto max-w-6xl space-y-6 px-4 pb-12 pt-8 sm:px-6 sm:pt-14">
      <Skeleton className="h-12 w-4/5 max-w-2xl sm:h-16" />
      <Skeleton className="h-5 w-3/5 max-w-xl" />
      <div className="flex gap-3">
        <Skeleton className="h-11 w-36" />
        <Skeleton className="h-11 w-44" />
      </div>
    </div>
  );
}

/**
 * Inicio según quién entra. Los eventos son exclusivos de la comunidad: sin sesión solo se muestra
 * la portada del campus y no se pide ningún dato de eventos al servidor.
 */
export function HomeGate() {
  const { status } = useSession();
  if (status === 'loading') return <HomeLoading />;
  return status === 'authenticated' ? <MemberHome /> : <GuestLanding />;
}
