// @vitest-environment jsdom
import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { DATA_CONSENT_VERSION } from '../../lib/auth/consent';

let search = new URLSearchParams();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ replace: vi.fn() }),
  useSearchParams: () => search,
  usePathname: () => '/',
}));

import { WelcomeForm } from './WelcomeForm';

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

const assign = vi.fn();

function stubAccept(handler: (init?: RequestInit) => Response | Promise<Response>) {
  const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
    if (String(url).endsWith('/auth/microsoft/aceptar')) return handler(init);
    throw new Error(`Llamada inesperada: ${url}`);
  });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

const submit = () => screen.getByRole('button', { name: /Continuar|Creando tu perfil/ }) as HTMLButtonElement;
const checkbox = () => screen.getByRole('checkbox') as HTMLInputElement;

beforeEach(() => {
  search = new URLSearchParams();
  assign.mockClear();
  vi.stubGlobal('location', { ...window.location, assign });
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('WelcomeForm', () => {
  it('explica qué datos se usan y para qué, y enlaza a la política de privacidad', () => {
    stubAccept(() => json(200, {}));
    render(<WelcomeForm />);

    expect(screen.getByRole('heading', { name: 'Antes de entrar' })).toBeTruthy();
    expect(screen.getByText(/Tu nombre y tu correo institucional/)).toBeTruthy();
    expect(screen.getByText(/identificador de tu cuenta de Microsoft/)).toBeTruthy();
    expect(screen.getByText(/organizador de un evento al que te inscribes ve tu nombre y tu correo/)).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Cómo tratamos tus datos' }).getAttribute('href')).toBe('/privacidad');
  });

  it('sin aceptar no se puede continuar ni se envía nada', () => {
    const fetchMock = stubAccept(() => json(200, {}));
    render(<WelcomeForm />);

    expect(checkbox().checked).toBe(false);
    expect(submit().disabled).toBe(true);

    fireEvent.submit(submit().closest('form') as HTMLFormElement);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(assign).not.toHaveBeenCalled();
  });

  it('al aceptar envía la versión del texto y vuelve a donde estaba', async () => {
    search = new URLSearchParams('volver=/eventos/abc');
    const fetchMock = stubAccept(() => json(200, {}));
    render(<WelcomeForm />);

    fireEvent.click(checkbox());
    expect(submit().disabled).toBe(false);
    fireEvent.click(submit());

    await waitFor(() => expect(assign).toHaveBeenCalledWith('/eventos/abc'));
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const body = JSON.parse(String(fetchMock.mock.calls[0][1]?.body));
    expect(body).toEqual({ aceptacion: true, version: DATA_CONSENT_VERSION, volver: '/eventos/abc' });
  });

  it('ignora un destino externo y vuelve al inicio', async () => {
    search = new URLSearchParams('volver=https://sitio-malicioso.com');
    stubAccept(() => json(200, {}));
    render(<WelcomeForm />);

    fireEvent.click(checkbox());
    fireEvent.click(submit());

    await waitFor(() => expect(assign).toHaveBeenCalledWith('/'));
  });

  it('un doble clic no duplica el envío', async () => {
    let release: (value: Response) => void = () => {};
    const fetchMock = stubAccept(() => new Promise<Response>((resolve) => (release = resolve)));
    render(<WelcomeForm />);

    fireEvent.click(checkbox());
    fireEvent.click(submit());
    fireEvent.click(submit());
    fireEvent.submit(submit().closest('form') as HTMLFormElement);

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(submit().disabled).toBe(true);
    expect(submit().textContent).toMatch(/Creando tu perfil/);

    release(json(200, {}));
    await waitFor(() => expect(assign).toHaveBeenCalledTimes(1));
  });

  it('si la sesión de bienvenida caducó, avisa y lleva a acceder de nuevo', async () => {
    stubAccept(() => json(401, { mensaje: 'Sesión pendiente inválida' }));
    render(<WelcomeForm />);

    fireEvent.click(checkbox());
    fireEvent.click(submit());

    const alert = await screen.findByRole('alert');
    expect(alert.textContent).toMatch(/Tu sesión de bienvenida caducó/);
    expect(screen.getByRole('link', { name: 'Volver a acceder' }).getAttribute('href')).toBe('/login');
    expect(assign).not.toHaveBeenCalled();
  });

  it('ante otro error muestra el mensaje y deja reintentar', async () => {
    stubAccept(() => json(503, { mensaje: 'Servicio no disponible' }));
    render(<WelcomeForm />);

    fireEvent.click(checkbox());
    fireEvent.click(submit());

    const alert = await screen.findByRole('alert');
    expect(alert.textContent).toMatch(/Servicio no disponible/);
    expect(screen.queryByRole('link', { name: 'Volver a acceder' })).toBeNull();
    await waitFor(() => expect(submit().disabled).toBe(false));
  });

  it('«Ahora no» regresa a acceder sin crear nada', () => {
    const fetchMock = stubAccept(() => json(200, {}));
    render(<WelcomeForm />);

    expect(screen.getByRole('link', { name: 'Ahora no' }).getAttribute('href')).toBe('/login');
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
