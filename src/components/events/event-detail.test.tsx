// @vitest-environment jsdom
import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { ApiRequestError } from '../../lib/api';
import { CampusEvent } from '../../types';

const push = vi.fn();
vi.mock('next/navigation', () => ({ useRouter: () => ({ push }) }));

const toastSuccess = vi.fn();
const toastError = vi.fn();
vi.mock('sonner', () => ({
  toast: {
    success: (...args: unknown[]) => toastSuccess(...args),
    error: (...args: unknown[]) => toastError(...args),
  },
}));

const getEvent = vi.fn();
vi.mock('../../lib/api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../lib/api')>()),
  api: { getEvent: (...args: unknown[]) => getEvent(...args) },
}));

let sessionStatus: 'loading' | 'authenticated' | 'anonymous' = 'authenticated';
vi.mock('../../lib/session/session', () => ({
  useSession: () => ({ status: sessionStatus }),
}));

const register = vi.fn();
const cancel = vi.fn();
const reload = vi.fn();
const isRegistered = vi.fn();
let registrationsStatus: 'idle' | 'loading' | 'ready' | 'error' = 'ready';

vi.mock('../../lib/registrations/registrations', () => ({
  useRegistrations: () => ({
    status: registrationsStatus,
    items: [],
    isRegistered,
    register,
    cancel,
    reload,
  }),
}));

import { EventDetail } from './EventDetail';

const FUTURE_START = new Date(Date.now() + 86_400_000).toISOString();
const FUTURE_END = new Date(Date.now() + 90_000_000).toISOString();

const EVENT: CampusEvent = {
  id: 'evt-1',
  title: 'Taller de Pruebas',
  description: 'Sesión práctica',
  category: 'ACADEMICO',
  organizerId: 'org-1',
  organizerName: 'Semillero',
  buildingId: 'BLQ-A',
  buildingName: 'Bloque A',
  specificLocation: 'Salón 101',
  startTime: FUTURE_START,
  endTime: FUTURE_END,
  originalEndTime: FUTURE_END,
  status: 'PUBLICADO',
  accessType: 'REGISTRO_PREVIO',
  price: '0.00',
  isPublic: true,
  requiresRegistration: true,
  maxCapacity: 30,
  availableCapacity: 10,
};

describe('EventDetail (manejo de errores y estado de inscripciones)', () => {
  beforeEach(() => {
    sessionStatus = 'authenticated';
    registrationsStatus = 'ready';
    getEvent.mockReset();
    register.mockReset();
    cancel.mockReset();
    reload.mockReset();
    isRegistered.mockReset().mockReturnValue(false);
    push.mockReset();
    toastSuccess.mockReset();
    toastError.mockReset();
  });

  afterEach(cleanup);

  it('muestra texto genérico en español si falla con un Error distinto a ApiRequestError', async () => {
    getEvent.mockRejectedValue(new Error('Unexpected token < in JSON at position 0'));

    render(<EventDetail id="evt-1" />);

    const alert = await screen.findByRole('alert');
    expect(alert.textContent).toContain('No pudimos cargar la actividad.');
    expect(alert.textContent).not.toContain('Unexpected token');
  });

  it('indica cuánto esperar cuando el servidor responde 429 con retryAfterSeconds al cargar o inscribirse', async () => {
    getEvent.mockRejectedValueOnce(new ApiRequestError('Demasiados intentos.', 429, [], 45));

    render(<EventDetail id="evt-1" />);

    const alert = await screen.findByRole('alert');
    expect(alert.textContent).toContain('45 segundos');

    cleanup();
    getEvent.mockResolvedValue(EVENT);
    register.mockRejectedValue(new ApiRequestError('Demasiados intentos.', 429, [], 90));

    render(<EventDetail id="evt-1" />);
    fireEvent.click(await screen.findByRole('button', { name: 'Inscribirme' }));

    await waitFor(() => expect(toastError).toHaveBeenCalledWith(expect.stringContaining('2 minutos')));
  });

  it('si registrations.status === "error", no ofrece Inscribirme y permite reintentar la comprobación', async () => {
    registrationsStatus = 'error';
    getEvent.mockResolvedValue(EVENT);

    render(<EventDetail id="evt-1" />);

    expect(await screen.findByText(/No pudimos comprobar si ya estás inscrito/)).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Inscribirme' })).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(reload).toHaveBeenCalledTimes(1);
  });
});
