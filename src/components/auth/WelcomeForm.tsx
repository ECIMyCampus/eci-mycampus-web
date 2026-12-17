'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { api, ApiRequestError } from '../../lib/api';
import { formatApiError } from '../events/api-error';
import { safeRedirect } from '../../lib/auth/redirect';
import { CONSENT_COPY, DATA_CONSENT_VERSION } from '../../lib/auth/consent';
import { Button } from '../ui/Button';
import { AuthShell, FormError } from './AuthShell';

interface WelcomeError {
  message: string;
  /** La sesión pendiente caducó: no sirve reintentar, hay que volver a acceder. */
  expired: boolean;
}

const EXPIRED = 'Tu sesión de bienvenida caducó. Inicia sesión de nuevo.';

/**
 * Primer ingreso con Microsoft. El backend no crea el perfil hasta que la persona acepta aquí el
 * tratamiento de sus datos (Ley 1581 de 2012); sin aceptar no se puede continuar.
 */
export function WelcomeForm() {
  const params = useSearchParams();
  const returnTo = safeRedirect(params.get('volver'));

  const [accepted, setAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<WelcomeError | null>(null);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    // Sin aceptación no se envía nada; con una petición en curso, el segundo clic no repite el envío.
    if (!accepted || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      await api.acceptWelcome({ version: DATA_CONSENT_VERSION, volver: returnTo });
      // Carga completa: el backend ya dejó la cookie de sesión y la aplicación la recupera al abrirse.
      window.location.assign(returnTo);
    } catch (cause) {
      setSubmitting(false);
      if (cause instanceof ApiRequestError && cause.status === 401) {
        setError({ message: EXPIRED, expired: true });
      } else {
        setError({
          message: formatApiError(cause, 'No pudimos crear tu perfil. Inténtalo de nuevo.'),
          expired: false,
        });
      }
    }
  };

  return (
    <AuthShell title={CONSENT_COPY.title} description={CONSENT_COPY.description}>
      <form onSubmit={onSubmit} noValidate>
        {error && (
          <div className="mb-4 space-y-2">
            <FormError message={error.message} />
            {error.expired && (
              <Link href="/login" className="inline-block text-sm font-medium text-ink underline underline-offset-4">
                Volver a acceder
              </Link>
            )}
          </div>
        )}

        <p className="text-sm text-ink-muted">{CONSENT_COPY.intro}</p>
        <ul className="mt-3 space-y-2.5">
          {CONSENT_COPY.items.map((item) => (
            <li key={item.what} className="rounded-control border border-line bg-surface-raised px-3.5 py-3 text-sm leading-snug">
              <span className="font-medium text-ink">{item.what}</span>
              <span className="text-ink-muted">, {item.why}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-ink-muted">{CONSENT_COPY.organizerNote}</p>

        <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm text-ink">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(event) => setAccepted(event.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 accent-accent"
          />
          <span>{CONSENT_COPY.checkbox}</span>
        </label>
        <Link href="/privacidad" className="mt-2 inline-block pl-8 text-xs font-medium text-ink-muted underline underline-offset-4 hover:text-ink">
          {CONSENT_COPY.policyLink}
        </Link>

        <Button type="submit" className="mt-6 w-full" disabled={!accepted || submitting} aria-busy={submitting}>
          {submitting ? CONSENT_COPY.submitting : CONSENT_COPY.submit}
        </Button>
        <Button href="/login" variant="ghost" className="mt-2 w-full">
          {CONSENT_COPY.decline}
        </Button>
      </form>
    </AuthShell>
  );
}
