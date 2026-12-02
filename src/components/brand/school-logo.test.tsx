// @vitest-environment jsdom
import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';

vi.mock('next/navigation', () => ({ usePathname: () => '/', useRouter: () => ({ replace: vi.fn(), push: vi.fn() }) }));
vi.mock('../../lib/session/session', () => ({ useSession: () => ({ status: 'anonymous', user: null }) }));

import { Navbar } from '../layout/Navbar';
import { SiteFooter } from '../layout/SiteFooter';
import { SCHOOL_NAME, SchoolLogo } from './SchoolLogo';

afterEach(cleanup);

describe('logo de la Escuela', () => {
  it('va al lado de ECI MyCampus en la barra superior y lleva al sitio de la Escuela', () => {
    render(<Navbar />);

    const header = screen.getByRole('banner');
    expect(header.textContent).toMatch(/ECI/);
    const link = screen.getByRole('link', { name: new RegExp(SCHOOL_NAME) });
    expect(link.getAttribute('href')).toBe('https://www.escuelaing.edu.co');
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toContain('noopener');
    expect(link.querySelector('img')).not.toBeNull();
  });

  it('la barra superior usa la versión compacta y el pie la completa, con «Vigilada MinEducación»', () => {
    const { unmount } = render(<Navbar />);
    expect(screen.getAllByAltText(SCHOOL_NAME)[0].getAttribute('src')).toMatch(/escuela-logo\.png/);
    unmount();

    render(<SiteFooter />);
    expect(screen.getByAltText(SCHOOL_NAME).getAttribute('src')).toMatch(/escuela-logo-vigilada\.png/);
  });

  it('el logo suelto tiene texto alternativo con el nombre completo de la Escuela', () => {
    render(<SchoolLogo />);
    expect(screen.getByAltText('Escuela Colombiana de Ingeniería Julio Garavito')).toBeTruthy();
  });
});
