// @vitest-environment jsdom
import React from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { PROGRAMS, programUrl } from '../../lib/programs/programs';
import { ProgramsExplorer } from './ProgramsExplorer';

afterEach(cleanup);

const cards = () => screen.queryAllByRole('link');
const search = (value: string) => fireEvent.change(screen.getByRole('searchbox'), { target: { value } });

describe('ProgramsExplorer', () => {
  it('muestra las 13 carreras, cada una enlazada a su página oficial', () => {
    render(<ProgramsExplorer />);
    expect(cards()).toHaveLength(PROGRAMS.length);
    expect(cards().map((card) => card.getAttribute('href'))).toEqual(PROGRAMS.map(programUrl));
  });

  it('filtra por grupo y marca el grupo elegido', () => {
    render(<ProgramsExplorer />);
    const chip = screen.getByRole('button', { name: 'Economía y Gestión' });
    fireEvent.click(chip);
    expect(chip.getAttribute('aria-pressed')).toBe('true');
    expect(cards()).toHaveLength(2);
    fireEvent.click(screen.getByRole('button', { name: 'Todas' }));
    expect(cards()).toHaveLength(PROGRAMS.length);
  });

  it('busca por nombre sin tildes y avisa cuando no hay resultados', () => {
    render(<ProgramsExplorer />);
    search('electronica');
    expect(cards()).toHaveLength(1);
    expect(screen.getByRole('status').textContent).toBe('1 carrera');
    search('zzz');
    expect(cards()).toHaveLength(0);
    expect(screen.getByText(/No hay carreras que coincidan/)).toBeTruthy();
  });
});
