// @vitest-environment jsdom
import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { AuthUser } from '../../types';

const toastSuccess = vi.fn();
const toastError = vi.fn();
vi.mock('sonner', () => ({ toast: { success: (...a: unknown[]) => toastSuccess(...a), error: (...a: unknown[]) => toastError(...a) } }));

const updateProfile = vi.fn();
const downloadMyData = vi.fn();
vi.mock('../../lib/api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../lib/api')>()),
  api: {
    updateProfile: (...a: unknown[]) => updateProfile(...a),
    downloadMyData: (...a: unknown[]) => downloadMyData(...a),
    getFaculties: async () => [],
  },
}));

let currentUser: AuthUser;
const updateUser = vi.fn();
vi.mock('../../lib/session/session', () => ({
  useSession: () => ({ status: 'authenticated', user: currentUser, logout: vi.fn(), updateUser }),
}));
vi.mock('next/navigation', () => ({ useRouter: () => ({ replace: vi.fn(), push: vi.fn() }) }));

import { ApiRequestError } from '../../lib/api';
import { DownloadMyData, MY_DATA_FILE } from './DownloadMyData';
import { ProfileEditor } from './ProfileEditor';
import { ProfileView } from './ProfileView';

const baseUser = (patch: Partial<AuthUser> = {}): AuthUser => ({
  id: 'u1',
  email: 'ana@mail.escuelaing.edu.co',
  role: 'ESTUDIANTE',
  fullName: 'Ana María Pérez',
  facultyId: null,
  isAuthorizedOrganizer: false,
  createdAt: '2026-11-15T12:00:00.000Z',
  academicProgram: null,
  semester: null,
  interests: [],
  avatarUrl: null,
  ...patch,
});

const select = (name: string) => screen.getByRole('combobox', { name: new RegExp(name) }) as HTMLSelectElement;
const checkbox = (name: RegExp) => screen.getByRole('checkbox', { name }) as HTMLInputElement;
const save = () => screen.getByRole('button', { name: /Guardar cambios|Guardando/ }) as HTMLButtonElement;

beforeEach(() => {
  currentUser = baseUser();
  [toastSuccess, toastError, updateProfile, downloadMyData, updateUser].forEach((mock) => mock.mockReset());
});
afterEach(cleanup);

describe('ProfileEditor', () => {
  it('parte de los datos actuales y no deja guardar sin cambios', () => {
    render(<ProfileEditor user={baseUser({ academicProgram: 'Ingeniería Civil', semester: 4 })} onSaved={vi.fn()} />);

    expect(select('Carrera').value).toBe('Ingeniería Civil');
    expect(select('Semestre').value).toBe('4');
    expect(checkbox(/recordatorios/).checked).toBe(true);
    expect(save().disabled).toBe(true);
  });

  it('carrera y semestre son opcionales y se eligen de una lista', () => {
    render(<ProfileEditor user={baseUser()} onSaved={vi.fn()} />);

    expect(select('Carrera').options.length).toBe(14); // «Sin elegir» + los 13 programas
    expect(select('Semestre').options.length).toBe(15); // «Sin elegir» + semestres 1 a 14
    expect(screen.getAllByText('Opcional').length).toBeGreaterThanOrEqual(2);
  });

  it('guarda carrera, semestre y recordatorios, y avisa a la pantalla con lo guardado', async () => {
    updateProfile.mockResolvedValue(undefined);
    const onSaved = vi.fn();
    render(<ProfileEditor user={baseUser()} onSaved={onSaved} />);

    fireEvent.change(select('Carrera'), { target: { value: 'Ingeniería de Sistemas' } });
    fireEvent.change(select('Semestre'), { target: { value: '7' } });
    fireEvent.click(checkbox(/recordatorios/));
    expect(save().disabled).toBe(false);
    fireEvent.click(save());

    await waitFor(() => expect(onSaved).toHaveBeenCalled());
    expect(updateProfile).toHaveBeenCalledWith({
      academicProgram: 'Ingeniería de Sistemas',
      semester: 7,
      useMicrosoftPhoto: true,
      emailReminders: false,
    });
    expect(onSaved).toHaveBeenCalledWith({
      academicProgram: 'Ingeniería de Sistemas',
      semester: 7,
      useMicrosoftPhoto: true,
      emailReminders: false,
    });
    expect(toastSuccess).toHaveBeenCalledWith('Guardamos tu perfil.');
  });

  it('dejar «Sin elegir» borra la carrera y el semestre', async () => {
    updateProfile.mockResolvedValue(undefined);
    render(<ProfileEditor user={baseUser({ academicProgram: 'Ingeniería Civil', semester: 3 })} onSaved={vi.fn()} />);

    fireEvent.change(select('Carrera'), { target: { value: '' } });
    fireEvent.change(select('Semestre'), { target: { value: '' } });
    fireEvent.click(save());

    await waitFor(() => expect(updateProfile).toHaveBeenCalled());
    expect(updateProfile).toHaveBeenCalledWith(expect.objectContaining({ academicProgram: null, semester: null }));
  });

  it('sin foto de Microsoft no se puede activar y se explica que van las iniciales', () => {
    render(<ProfileEditor user={baseUser({ avatarUrl: null })} onSaved={vi.fn()} />);

    expect(checkbox(/foto de Microsoft/).disabled).toBe(true);
    expect(screen.getByText(/no tiene foto: se muestran tus iniciales/)).toBeTruthy();
  });

  it('con foto, la persona puede apagarla y se guarda esa elección', async () => {
    updateProfile.mockResolvedValue(undefined);
    render(<ProfileEditor user={baseUser({ avatarUrl: 'https://foto.test/a.jpg' })} onSaved={vi.fn()} />);

    expect(checkbox(/foto de Microsoft/).checked).toBe(true);
    fireEvent.click(checkbox(/foto de Microsoft/));
    fireEvent.click(save());

    await waitFor(() => expect(updateProfile).toHaveBeenCalledWith(expect.objectContaining({ useMicrosoftPhoto: false })));
  });

  it('los correos esenciales no se pueden apagar: se explica junto al interruptor', () => {
    render(<ProfileEditor user={baseUser()} onSaved={vi.fn()} />);

    expect(screen.getByText(/La confirmación y la cancelación de tus inscripciones te llegan siempre/)).toBeTruthy();
  });

  it('si el servidor rechaza el cambio muestra el mensaje y conserva lo escrito', async () => {
    updateProfile.mockRejectedValue(new ApiRequestError('El semestre debe estar entre 1 y 14.', 400));
    const onSaved = vi.fn();
    render(<ProfileEditor user={baseUser()} onSaved={onSaved} />);

    fireEvent.change(select('Semestre'), { target: { value: '5' } });
    fireEvent.click(save());

    expect((await screen.findByRole('alert')).textContent).toMatch(/El semestre debe estar entre 1 y 14/);
    expect(onSaved).not.toHaveBeenCalled();
    expect(select('Semestre').value).toBe('5');
    await waitFor(() => expect(save().disabled).toBe(false));
  });
});

describe('DownloadMyData', () => {
  it('descarga una copia de los datos como archivo', async () => {
    downloadMyData.mockResolvedValue({ perfil: { fullName: 'Ana' }, inscripciones: [] });
    const createObjectURL = vi.fn(() => 'blob:datos');
    const revokeObjectURL = vi.fn();
    vi.stubGlobal('URL', Object.assign(URL, { createObjectURL, revokeObjectURL }));
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
    let fileName = '';
    const original = document.createElement.bind(document);
    vi.spyOn(document, 'createElement').mockImplementation((tag: string) => {
      const el = original(tag);
      if (tag === 'a') Object.defineProperty(el, 'download', { set: (v) => (fileName = v), get: () => fileName });
      return el;
    });

    render(<DownloadMyData />);
    fireEvent.click(screen.getByRole('button', { name: /Descargar mis datos/ }));

    await waitFor(() => expect(toastSuccess).toHaveBeenCalledWith('Descargamos tus datos.'));
    expect(downloadMyData).toHaveBeenCalledTimes(1);
    const blob = (createObjectURL.mock.calls[0] as unknown as [Blob])[0];
    expect(blob.type).toBe('application/json');
    const text = await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.readAsText(blob);
    });
    expect(text).toContain('"fullName": "Ana"');
    expect(fileName).toBe(MY_DATA_FILE);
    expect(click).toHaveBeenCalled();
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:datos');
    vi.restoreAllMocks();
  });

  it('si falla avisa y deja volver a intentar', async () => {
    downloadMyData.mockRejectedValue(new ApiRequestError('No pudimos preparar tus datos.', 500));
    render(<DownloadMyData />);

    fireEvent.click(screen.getByRole('button', { name: /Descargar mis datos/ }));

    await waitFor(() => expect(toastError).toHaveBeenCalledWith('No pudimos preparar tus datos.'));
    await waitFor(() => expect((screen.getByRole('button', { name: /Descargar mis datos/ }) as HTMLButtonElement).disabled).toBe(false));
  });
});

describe('ProfileView', () => {
  it('muestra el semestre, ofrece editar y descargar los datos, y no ofrece borrar la cuenta', () => {
    currentUser = baseUser({ academicProgram: 'Ingeniería Civil', semester: 6 });
    const { container } = render(<ProfileView />);

    const labels = Array.from(container.querySelectorAll('dt')).map((dt) => dt.textContent);
    expect(labels).toContain('Semestre');
    expect(container.querySelector('dt + dd')).not.toBeNull();
    expect(screen.getAllByText('6').length).toBeGreaterThan(0);
    expect(screen.getByRole('heading', { name: 'Tu perfil' })).toBeTruthy();
    expect(screen.getByRole('button', { name: /Descargar mis datos/ })).toBeTruthy();
    expect(screen.queryByText(/borrar|eliminar/i)).toBeNull();
  });

  it('muestra las iniciales si no hay foto o la persona la apagó, y la foto si la usa', () => {
    currentUser = baseUser({ avatarUrl: null });
    const { container, rerender } = render(<ProfileView />);
    expect(container.querySelector('header img')).toBeNull();
    expect(container.querySelector('header span')?.textContent).toBe('AP');

    currentUser = baseUser({ avatarUrl: 'https://foto.test/a.jpg', useMicrosoftPhoto: false });
    rerender(<ProfileView />);
    expect(container.querySelector('header img')).toBeNull();

    currentUser = baseUser({ avatarUrl: 'https://foto.test/a.jpg', useMicrosoftPhoto: true });
    rerender(<ProfileView />);
    expect(container.querySelector('header img')?.getAttribute('src')).toBe('https://foto.test/a.jpg');
  });
});
