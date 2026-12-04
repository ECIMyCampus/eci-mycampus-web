// @vitest-environment jsdom
import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { SessionProvider } from '../../lib/session/session';
import { navItemsFor } from '../layout/nav-items';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => '/',
}));
vi.mock('sonner', () => ({ toast: { info: vi.fn(), success: vi.fn(), error: vi.fn() } }));
vi.mock('../brand/LivingBackground', () => ({ LivingBackground: () => null }));
vi.mock('../radar/RadarFeed', () => ({
  RadarFeed: () => <div data-testid="radar-feed" />,
  RadarSkeleton: () => <div data-testid="radar-skeleton" />,
}));

import { HomeGate } from './HomeGate';

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

const ME = {
  id: 'u1',
  email: 'ana@mail.escuelaing.edu.co',
  role: 'ESTUDIANTE',
  fullName: 'Ana María Pérez',
  facultyId: null,
  isAuthorizedOrganizer: false,
  createdAt: '2026-11-15T12:00:00.000Z',
  academicProgram: null,
  interests: [],
  avatarUrl: null,
};

function stubBackend({ loggedIn }: { loggedIn: boolean }) {
  const fetchMock = vi.fn(async (url: string) => {
    const path = String(url).replace('/api/v1', '');
    if (path === '/auth/refresh') return loggedIn ? json(200, { token: 'tk' }) : json(401, { mensaje: 'Sin sesión' });
    if (path === '/auth/me') return json(200, ME);
    throw new Error(`Llamada inesperada: ${url}`);
  });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('HomeGate', () => {
  it('sin sesión muestra la portada del campus y no pide ni dibuja datos de eventos', async () => {
    const fetchMock = stubBackend({ loggedIn: false });
    render(
      <SessionProvider>
        <HomeGate />
      </SessionProvider>,
    );

    expect(await screen.findByRole('heading', { level: 1, name: /Tu campus\. Tu mundo\./ })).toBeTruthy();
    expect(screen.queryByTestId('radar-feed')).toBeNull();
    expect(screen.queryByTestId('radar-skeleton')).toBeNull();
    // Solo se consultó si había sesión: ninguna llamada a eventos ni al radar.
    for (const [url] of fetchMock.mock.calls) {
      expect(String(url)).not.toMatch(/radar|events|registrations/);
    }
    expect(screen.getByRole('link', { name: /Explorar el campus/ }).getAttribute('href')).toBe('/mapa');
    expect(screen.getByRole('link', { name: /Ver carreras/ }).getAttribute('href')).toBe('/carreras');
    // Los eventos son de la comunidad: la tarjeta lleva al acceso y lo dice.
    const life = screen.getByRole('link', { name: /Vida en la Escuela/ });
    expect(life.getAttribute('href')).toBe('/login');
    expect(life.textContent).toContain('accede con tu cuenta de la Escuela');
  });

  it('mientras se consulta la sesión no muestra ni la portada ni el radar', async () => {
    let finish: (res: Response) => void = () => {};
    vi.stubGlobal('fetch', vi.fn(() => new Promise<Response>((resolve) => (finish = resolve))));
    render(
      <SessionProvider>
        <HomeGate />
      </SessionProvider>,
    );

    expect(screen.getByRole('status', { name: 'Cargando' })).toBeTruthy();
    expect(screen.queryByRole('heading', { level: 1 })).toBeNull();
    expect(screen.queryByTestId('radar-feed')).toBeNull();

    // Se termina la consulta (visitante) para no dejar una renovación colgada que afecte a la siguiente prueba.
    finish(json(401, { mensaje: 'Sin sesión' }));
    expect(await screen.findByRole('heading', { level: 1, name: /Tu campus/ })).toBeTruthy();
  });

  it('con sesión muestra el radar de la comunidad, no la portada', async () => {
    stubBackend({ loggedIn: true });
    render(
      <SessionProvider>
        <HomeGate />
      </SessionProvider>,
    );

    expect(await screen.findByTestId('radar-feed')).toBeTruthy();
    expect(screen.getByRole('heading', { level: 1, name: /Qué está pasando ahora/ })).toBeTruthy();
    expect(screen.queryByText(/Conoce el campus de la Escuela/)).toBeNull();
  });
});

describe('navegación según la sesión', () => {
  const hrefs = (status: Parameters<typeof navItemsFor>[0]) => navItemsFor(status).map((item) => item.href);

  it('el invitado y la carga solo ven información del campus', () => {
    for (const status of ['anonymous', 'loading'] as const) {
      expect(hrefs(status)).toEqual(['/', '/mapa', '/carreras']);
      expect(navItemsFor(status)[0].label).toBe('Inicio');
    }
  });

  it('la comunidad ve radar, agenda y perfil', () => {
    expect(hrefs('authenticated')).toEqual(['/', '/mapa', '/carreras', '/mis-eventos', '/perfil']);
    expect(navItemsFor('authenticated')[0].label).toBe('Radar en vivo');
  });
});
