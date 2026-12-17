// @vitest-environment jsdom
import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import ErrorPage from './error';
import GlobalError from './global-error';

describe('Límites de error en App Router', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('error.tsx registra el digest por console.error y ofrece volver al inicio en lugar del radar', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const reset = vi.fn();
    const err = Object.assign(new Error('Fallo interno'), { digest: 'dig-123' });

    render(<ErrorPage error={err} reset={reset} />);

    expect(spy).toHaveBeenCalledWith(expect.any(String), { digest: 'dig-123' });
    expect(screen.getByRole('alert').textContent).toMatch(/vuelve al inicio/i);
    expect(screen.getByRole('alert').textContent).not.toMatch(/radar/i);

    const homeLink = screen.getByRole('link', { name: 'Ir al inicio' });
    expect(homeLink.getAttribute('href')).toBe('/');

    fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(reset).toHaveBeenCalledTimes(1);
  });

  it('global-error.tsx muestra pantalla en español si falla el layout raíz y permite reintentar o ir al inicio', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const reset = vi.fn();
    const err = Object.assign(new Error('Fallo en layout'), { digest: 'dig-root-99' });

    render(<GlobalError error={err} reset={reset} />);

    expect(spy).toHaveBeenCalledWith(expect.any(String), { digest: 'dig-root-99' });
    expect(screen.getByRole('heading', { name: 'Algo salió mal' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Ir al inicio' }).getAttribute('href')).toBe('/');

    fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(reset).toHaveBeenCalledTimes(1);
  });
});
