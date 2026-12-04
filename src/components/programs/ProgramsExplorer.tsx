'use client';

import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { PROGRAM_AREAS, ProgramArea, filterPrograms } from '../../lib/programs/programs';
import { cn } from '../../lib/utils';
import { ProgramCard } from './ProgramCard';

const FILTERS: { id: ProgramArea | null; label: string }[] = [{ id: null, label: 'Todas' }, ...PROGRAM_AREAS];

/** Las carreras de pregrado en cuadrícula, con buscador por nombre y filtro por grupo. */
export function ProgramsExplorer() {
  const [query, setQuery] = useState('');
  const [area, setArea] = useState<ProgramArea | null>(null);
  const programs = filterPrograms(query, area);

  return (
    <div>
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <label className="relative block w-full md:max-w-sm">
          <span className="sr-only">Buscar programa</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar programa…"
            className="min-h-11 w-full rounded-full border border-line-strong bg-surface-raised pl-10 pr-4 text-base text-ink placeholder:text-ink-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
          />
        </label>
        <div role="group" aria-label="Filtrar por grupo" className="flex flex-wrap gap-2">
          {FILTERS.map((filter) => (
            <button
              key={filter.label}
              type="button"
              aria-pressed={area === filter.id}
              onClick={() => setArea(filter.id)}
              className={cn(
                'pressable min-h-11 rounded-full border px-5 text-sm font-semibold transition-colors duration-fast ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink',
                area === filter.id
                  ? 'border-accent-ink bg-accent text-white'
                  : 'border-line-strong bg-surface-raised text-ink hover:border-ink-subtle',
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" role="status">
        {programs.length === 1 ? '1 carrera' : `${programs.length} carreras`}
      </p>

      {programs.length > 0 ? (
        <ul aria-label="Programas de pregrado" className="mt-6 flex flex-wrap justify-center gap-3 sm:gap-4">
          {programs.map((program) => (
            <li
              key={program.slug}
              className="w-[calc((100%-0.75rem)/2)] sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)] xl:w-[calc((100%-4rem)/5)]"
            >
              <ProgramCard program={program} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-10 text-center text-sm text-ink-muted">
          No hay carreras que coincidan con tu búsqueda. Prueba con otro nombre o elige «Todas».
        </p>
      )}
    </div>
  );
}
