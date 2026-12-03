/**
 * Programas de pregrado y su color oficial. Los colores salen de la carpeta `docs/Colors` del backend (uno por carrera,
 * tomados de la página de la Escuela). El orden es el de la página.
 */
/** Grupo por el que se filtra la página de carreras. */
export type ProgramArea = 'ingenierias' | 'ciencias' | 'economia';

export const PROGRAM_AREAS: { id: ProgramArea; label: string }[] = [
  { id: 'ingenierias', label: 'Ingenierías' },
  { id: 'ciencias', label: 'Ciencias' },
  { id: 'economia', label: 'Economía y Gestión' },
];

export interface Program {
  /** Nombre completo, tal como lo escribe la Escuela. */
  name: string;
  /** El nombre partido en dos líneas para el cuadro: lo que antecede («Ingeniería de») y lo principal. */
  lines: [string | null, string];
  /** Color oficial del programa. */
  color: string;
  /** Tramo de la página oficial del programa. */
  slug: string;
  area: ProgramArea;
}

export const PROGRAMS_BASE_URL = 'https://www.escuelaing.edu.co/es/programas';

export const PROGRAMS: Program[] = [
  { name: 'Ingeniería de Sistemas', lines: ['Ingeniería de', 'Sistemas'], color: '#004b19', slug: 'ingenieria-de-sistemas', area: 'ingenierias' },
  { name: 'Ingeniería de Inteligencia Artificial', lines: ['Ingeniería de', 'Inteligencia Artificial'], color: '#6459c4', slug: 'ingenieria-de-inteligencia-artificial', area: 'ingenierias' },
  { name: 'Ingeniería de Ciberseguridad', lines: ['Ingeniería de', 'Ciberseguridad'], color: '#bed600', slug: 'ingenieria-de-ciberseguridad', area: 'ingenierias' },
  { name: 'Ingeniería Electrónica', lines: ['Ingeniería', 'Electrónica'], color: '#003399', slug: 'ingenieria-de-electronica', area: 'ingenierias' },
  { name: 'Ingeniería Eléctrica', lines: ['Ingeniería', 'Eléctrica'], color: '#210042', slug: 'ingenieria-electrica', area: 'ingenierias' },
  { name: 'Ingeniería Civil', lines: ['Ingeniería', 'Civil'], color: '#5e0500', slug: 'ingenieria-civil', area: 'ingenierias' },
  { name: 'Ingeniería Ambiental', lines: ['Ingeniería', 'Ambiental'], color: '#7bba25', slug: 'ingenieria-ambiental', area: 'ingenierias' },
  { name: 'Ingeniería Industrial', lines: ['Ingeniería', 'Industrial'], color: '#cc6633', slug: 'ingenieria-industrial', area: 'ingenierias' },
  { name: 'Ingeniería Estadística', lines: ['Ingeniería', 'Estadística'], color: '#00d900', slug: 'ingenieria-estadistica', area: 'ingenierias' },
  { name: 'Ingeniería en Biotecnología', lines: ['Ingeniería en', 'Biotecnología'], color: '#65cfe9', slug: 'ingenieria-en-biotecnologia', area: 'ingenierias' },
  { name: 'Economía', lines: [null, 'Economía'], color: '#007aa0', slug: 'economia', area: 'economia' },
  { name: 'Administración de Empresas', lines: [null, 'Administración de Empresas'], color: '#90006f', slug: 'administracion-de-empresas', area: 'economia' },
  { name: 'Matemáticas', lines: [null, 'Matemáticas'], color: '#003366', slug: 'matematicas', area: 'ciencias' },
];

export const programUrl = (program: Program): string => `${PROGRAMS_BASE_URL}/${program.slug}/`;

const plain = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();

/** Las carreras de un grupo cuyo nombre contiene lo buscado, sin importar tildes ni mayúsculas. */
export const filterPrograms = (query: string, area: ProgramArea | null): Program[] => {
  const wanted = plain(query);
  return PROGRAMS.filter((program) => (!area || program.area === area) && plain(program.name).includes(wanted));
};
