// @vitest-environment jsdom
import React from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { SiteFooter } from '../../components/layout/SiteFooter';
import PrivacyPage from './page';

describe('página de privacidad', () => {
  afterEach(cleanup);

  it('cubre datos, cookies, terceros y derechos, con lo que la aplicación hace de verdad', () => {
    render(<PrivacyPage />);

    expect(screen.getByRole('heading', { level: 1, name: 'Privacidad y cookies' })).toBeTruthy();
    for (const title of ['Qué datos usamos y para qué', 'Cookies y almacenamiento', 'Servicios de terceros', 'Tus derechos']) {
      expect(screen.getByRole('heading', { level: 2, name: title })).toBeTruthy();
    }
    expect(screen.getAllByText(/Mapbox/).length).toBeGreaterThan(0);
    expect(screen.getByText(/Ley 1581 de 2012/)).toBeTruthy();
    expect(screen.getByText(/No usamos cookies de analítica/)).toBeTruthy();
  });

  it('declara los datos nuevos del acceso con Microsoft y quién los ve', () => {
    render(<PrivacyPage />);

    expect(screen.getByText(/identificador de tu cuenta de Microsoft/)).toBeTruthy();
    expect(screen.getByText(/Tu foto de Microsoft/)).toBeTruthy();
    expect(screen.getByText(/Tu carrera y tu semestre/)).toBeTruthy();
    expect(screen.getByText(/Son opcionales y la Escuela no los verifica/, { exact: false })).toBeTruthy();
    expect(screen.getByText(/aprobadoras ven las solicitudes de actividades/, { exact: false })).toBeTruthy();
    expect(screen.getByText(/ve tu nombre y tu correo/, { exact: false })).toBeTruthy();
  });

  it('dice que la ubicación se queda en el dispositivo y cuánto se conserva la auditoría', () => {
    render(<PrivacyPage />);

    expect(screen.getByRole('heading', { level: 2, name: 'Tu ubicación' })).toBeTruthy();
    expect(screen.getByText(/solo en tu dispositivo/, { exact: false })).toBeTruthy();
    expect(screen.getByText(/No la guardamos ni la enviamos a nuestros servidores/)).toBeTruthy();
    expect(screen.getByText(/Se conserva 6 meses y luego se borra/, { exact: false })).toBeTruthy();
  });

  it('nombra a Resend como tercero que envía los correos', () => {
    render(<PrivacyPage />);

    expect(screen.getByText('Resend')).toBeTruthy();
    expect(screen.getByText(/recibe tu correo y tu\s+nombre/, { exact: false })).toBeTruthy();
  });

  it('explica la descarga de datos y que no hay botón de borrar la cuenta', () => {
    render(<PrivacyPage />);

    expect(screen.getByText(/puedes descargar una copia de tus datos/, { exact: false })).toBeTruthy();
    expect(screen.getByText(/no hay un botón para borrar la cuenta/, { exact: false })).toBeTruthy();
  });

  it('el invitado ya no ve el radar: solo mapa, lugares y carreras', () => {
    render(<PrivacyPage />);

    expect(screen.queryByText(/ver el radar, el mapa y las carreras/)).toBeNull();
    expect(screen.getByText(/ver el mapa, los lugares del campus y las carreras/, { exact: false })).toBeTruthy();
  });

  it('remite a la política de la Escuela cuando no hay una dirección propia configurada', () => {
    render(<PrivacyPage />);
    const link = screen.getByRole('link', { name: 'escuelaing.edu.co' });
    expect(link.getAttribute('href')).toBe('https://www.escuelaing.edu.co');
    expect(link.getAttribute('rel')).toContain('noopener');
  });

  it('el pie lleva a la página', () => {
    render(<SiteFooter />);
    expect(screen.getByRole('link', { name: 'Privacidad y cookies' }).getAttribute('href')).toBe('/privacidad');
  });
});
