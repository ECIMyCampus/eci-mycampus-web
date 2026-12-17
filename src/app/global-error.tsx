'use client';

import React, { useEffect } from 'react';
import './globals.css';

/** Límite de error raíz: se muestra en español si falla el layout principal de la aplicación. */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Error crítico en la aplicación:', { digest: error.digest });
  }, [error]);

  return (
    <html lang="es" className="dark">
      <body className="flex min-h-dvh items-center justify-center bg-canvas px-4 py-12 font-sans text-ink antialiased">
        <main role="alert" className="mx-auto max-w-md space-y-4 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-ink">Algo salió mal</h1>
          <p className="text-sm leading-relaxed text-ink-muted">
            Ocurrió un error inesperado al cargar la aplicación. Inténtalo de nuevo o vuelve al inicio.
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-10 items-center justify-center rounded-control bg-accent px-4 py-2 text-sm font-medium text-white transition-colors duration-fast ease-out hover:bg-accent-hover"
            >
              Reintentar
            </button>
            <a
              href="/"
              className="inline-flex min-h-10 items-center justify-center rounded-control border border-line bg-surface-raised px-4 py-2 text-sm font-medium text-ink transition-colors duration-fast ease-out hover:bg-surface"
            >
              Ir al inicio
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
