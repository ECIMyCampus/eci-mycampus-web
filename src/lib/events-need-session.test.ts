import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from './api';
import { DEMO_BUILDINGS, DEMO_SPORTS } from './map/demo-data';
import { loadCampusMapData } from './map/map-service';
import { setAccessToken } from './session/token-store';

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

afterEach(() => {
  vi.unstubAllGlobals();
  setAccessToken(null);
});

describe('los eventos se piden con la sesión', () => {
  beforeEach(() => setAccessToken('tk-comunidad'));

  it('el radar viaja con el token de acceso', async () => {
    const fetchMock = vi.fn(async () => json(200, { data: [], meta: {} }));
    vi.stubGlobal('fetch', fetchMock);

    await api.getRadar({ limit: 5 });

    const [, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect((init.headers as Record<string, string>).authorization).toBe('Bearer tk-comunidad');
  });

  it('un 401 del radar intenta renovar la sesión una vez', async () => {
    const urls: string[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string) => {
        urls.push(String(url));
        return json(401, { mensaje: 'Sin sesión' });
      }),
    );

    await expect(api.getRadar()).rejects.toMatchObject({ status: 401 });

    expect(urls.filter((u) => u.includes('/auth/refresh'))).toHaveLength(1);
  });
});

describe('el mapa del invitado', () => {
  it('sin sesión muestra solo el campus: no pide el radar', async () => {
    const urls: string[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string) => {
        urls.push(String(url));
        if (url.includes('/campus/buildings')) return json(200, DEMO_BUILDINGS);
        if (url.includes('/campus/sports')) return json(200, DEMO_SPORTS);
        return json(500, { mensaje: 'no debía pedirse' });
      }),
    );

    const data = await loadCampusMapData({ withEvents: false });

    expect(urls.some((u) => u.includes('/radar'))).toBe(false);
    expect(data.points.length).toBeGreaterThan(0);
    expect(data.points.every((p) => p.events.length === 0 && p.liveCount === 0)).toBe(true);
  });

  it('sin sesión y sin conexión no inventa eventos de ejemplo', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('sin conexión')));

    const data = await loadCampusMapData({ withEvents: false });

    expect(data.source).toBe('demo');
    expect(data.points.every((p) => p.events.length === 0)).toBe(true);
  });
});
