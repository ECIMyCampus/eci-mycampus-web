// @vitest-environment jsdom
import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { createDemoEvents } from '../../lib/map/demo-data';

const replace = vi.fn();
let pathname = '/mis-eventos';
vi.mock('next/navigation', () => ({
  useRouter: () => ({ replace, push: vi.fn() }),
  usePathname: () => pathname,
}));
vi.mock('sonner', () => ({ toast: { success: vi.fn(), error: vi.fn(), info: vi.fn() } }));

let sessionStatus: 'loading' | 'authenticated' | 'anonymous' = 'anonymous';
vi.mock('../../lib/session/session', () => ({ useSession: () => ({ status: sessionStatus }) }));

vi.mock('../../lib/registrations/registrations', () => ({
  useRegistrations: () => ({ isRegistered: () => false, register: vi.fn(), cancel: vi.fn() }),
}));

const getEvent = vi.fn();
vi.mock('../../lib/api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../lib/api')>()),
  api: { getEvent: (...args: unknown[]) => getEvent(...args) },
}));

import { EventDetail } from '../events/EventDetail';
import { RequireSession } from './RequireSession';

beforeEach(() => {
  sessionStatus = 'anonymous';
  pathname = '/mis-eventos';
  replace.mockReset();
  getEvent.mockReset();
});
afterEach(cleanup);

describe('RequireSession', () => {
  it('manda a iniciar sesión, con regreso a la misma pantalla, y no pide el evento', () => {
    render(
      <RequireSession returnTo="/eventos/abc">
        <EventDetail id="abc" />
      </RequireSession>,
    );

    expect(replace).toHaveBeenCalledWith('/login?volver=%2Feventos%2Fabc');
    expect(getEvent).not.toHaveBeenCalled();
  });

  it('sin indicar el destino vuelve a la ruta actual', () => {
    pathname = '/mis-eventos';
    render(
      <RequireSession>
        <p>contenido de la comunidad</p>
      </RequireSession>,
    );

    expect(replace).toHaveBeenCalledWith('/login?volver=%2Fmis-eventos');
    expect(screen.queryByText('contenido de la comunidad')).toBeNull();
  });

  it('mientras se consulta la sesión no muestra el contenido ni redirige', () => {
    sessionStatus = 'loading';
    render(
      <RequireSession returnTo="/eventos/abc">
        <EventDetail id="abc" />
      </RequireSession>,
    );

    expect(screen.getByRole('status', { name: 'Cargando' })).toBeTruthy();
    expect(replace).not.toHaveBeenCalled();
    expect(getEvent).not.toHaveBeenCalled();
  });

  it('con sesión muestra la pantalla y pide el evento', async () => {
    sessionStatus = 'authenticated';
    getEvent.mockResolvedValue({ ...createDemoEvents()[0], id: 'abc', title: 'Foro de robótica' });
    render(
      <RequireSession returnTo="/eventos/abc">
        <EventDetail id="abc" />
      </RequireSession>,
    );

    await waitFor(() => expect(getEvent).toHaveBeenCalledWith('abc'));
    expect(await screen.findByText('Foro de robótica')).toBeTruthy();
    expect(replace).not.toHaveBeenCalled();
  });
});
