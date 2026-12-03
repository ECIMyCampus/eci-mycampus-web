import React from 'react';
import Image from 'next/image';
import { Wordmark } from '../brand/Wordmark';
import { ManchasBubble } from '../brand/ManchasBubble';
import { SchoolLogo } from '../brand/SchoolLogo';
import { StringCurve } from '../brand/StringCurve';
import { cn } from '../../lib/utils';
import { manchasOutlineClass, manchasSize, manchasSrc } from '../../lib/brand/manchas';

interface AuthShellProps {
  title: string;
  description: string;
  children: React.ReactNode;
  /** Letra pequeña al final de la columna: ayuda, tratamiento de datos. */
  fineprint?: React.ReactNode;
}

/**
 * Marco de la pantalla de acceso, partido en dos mitades: el formulario a la izquierda y el
 * contorno animado del edificio E a la derecha. En celular la animación pasa arriba, como banda corta.
 * Ocupa toda la pantalla, sin las barras de navegación.
 */
export function AuthShell({ title, description, children, fineprint }: AuthShellProps) {
  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto bg-canvas lg:overflow-hidden">
      <div className="grid min-h-full lg:h-full lg:grid-cols-2">
        {/* El fondo va fuera de la columna que se desplaza, para que no se mueva con el contenido. */}
        <div className="relative isolate order-2 flex min-h-0 flex-col overflow-hidden lg:order-1">
          <div aria-hidden="true" className="access-glow absolute inset-0 -z-20" />
          <StringCurve className="access-curve pointer-events-none absolute bottom-0 right-0 -z-10 h-[70%] w-full text-ink lg:hidden" />
          {/* En escritorio el logo va pequeño en la esquina: la otra mitad ya trae la curva y el edificio. */}
          <div className="absolute left-8 top-6 z-10 hidden lg:block">
            <SchoolLogo variant="full" priority className="w-28 opacity-80 2xl:w-36" />
          </div>
          <section className="relative flex flex-1 flex-col justify-start px-4 pb-36 pt-8 sm:px-12 lg:min-h-0 lg:overflow-y-auto lg:pb-12 lg:pt-28">
            <div className="mx-auto w-full max-w-md lg:my-auto">
              <h1 className="text-2xl font-semibold text-ink sm:text-3xl">{title}</h1>
              <p className="mt-1.5 text-sm text-ink-muted">{description}</p>
              <div className="mt-8">{children}</div>
              <div className="mt-12 flex justify-center lg:hidden">
                <SchoolLogo variant="full" priority className="w-32 opacity-80" />
              </div>
              {fineprint && <div className="mt-4 lg:mt-10 space-y-1 text-center text-xs leading-relaxed text-ink-muted">{fineprint}</div>}
            </div>
            <Image
              src={manchasSrc('saludo-1')}
              alt=""
              aria-hidden="true"
              width={manchasSize('saludo-1').width}
              height={manchasSize('saludo-1').height}
              className={cn(manchasOutlineClass, 'mascot-rise pointer-events-none absolute bottom-0 right-4 h-28 w-auto select-none sm:fixed sm:right-10 lg:hidden')}
            />
          </section>
        </div>

        <aside className="relative isolate order-1 flex h-44 items-center justify-center overflow-hidden border-b border-line lg:order-2 lg:h-auto lg:border-b-0 lg:border-l">
          {/* Dibujo de líneas del edificio E, en blanco, con una luz que lo recorre. */}
          <div aria-hidden="true" className="led-outline -z-20" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-canvas/30 via-canvas/50 to-canvas lg:bg-gradient-to-t" />
          {/* Velo oscuro detrás del logotipo: las líneas del edificio no deben cruzar las letras. */}
          <div aria-hidden="true" className="logo-scrim absolute inset-0 -z-10" />
          <div className="flex flex-col items-center text-center">
            <Wordmark background className="text-[30px] lg:text-[64px]" />
          </div>
          {/* Manchas saluda desde la esquina de esta mitad; el globo va a su lado, a media altura, lejos del logotipo. */}
          <div className="pointer-events-none absolute bottom-0 right-8 hidden items-end gap-3 lg:flex">
            <ManchasBubble className="bubble-in relative mb-[min(12vh,115px)] max-w-[13rem] rounded-2xl bg-surface-raised px-3.5 py-2.5 text-sm leading-snug text-ink after:absolute after:-right-1 after:top-1/2 after:h-3 after:w-3 after:-translate-y-1/2 after:rotate-45 after:rounded-sm after:bg-surface-raised after:content-['']" />
            <Image
              src={manchasSrc('saludo-1')}
              alt="Manchas, la mascota, saludando"
              width={manchasSize('saludo-1').width}
              height={manchasSize('saludo-1').height}
              priority
              className={cn(manchasOutlineClass, 'mascot-rise h-[min(26vh,250px)] w-auto select-none')}
            />
          </div>
        </aside>
      </div>
    </div>
  );
}

/** Mensaje de error de la acción completa (no de un campo). Los lectores de pantalla lo anuncian. */
export function FormError({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <p role="alert" className="rounded-control border border-accent-ink/40 bg-accent/10 px-3 py-2.5 text-sm text-ink">
      {message}
    </p>
  );
}
