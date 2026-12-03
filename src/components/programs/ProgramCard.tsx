import React from 'react';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  CircuitBoard,
  Code,
  Coins,
  Cpu,
  Dna,
  Factory,
  HardHat,
  Leaf,
  LucideIcon,
  ShieldCheck,
  Sigma,
  Zap,
} from 'lucide-react';
import { Program, programUrl } from '../../lib/programs/programs';
import { CardPattern, PatternKind } from './CardPattern';

const LOOK: Record<string, { icon: LucideIcon; pattern: PatternKind }> = {
  'ingenieria-de-sistemas': { icon: Code, pattern: 'dots' },
  'ingenieria-de-inteligencia-artificial': { icon: Cpu, pattern: 'waves' },
  'ingenieria-de-ciberseguridad': { icon: ShieldCheck, pattern: 'lines' },
  'ingenieria-de-electronica': { icon: CircuitBoard, pattern: 'chevrons' },
  'ingenieria-electrica': { icon: Zap, pattern: 'lines' },
  'ingenieria-civil': { icon: HardHat, pattern: 'arcs' },
  'ingenieria-ambiental': { icon: Leaf, pattern: 'waves' },
  'ingenieria-industrial': { icon: Factory, pattern: 'arcs' },
  'ingenieria-estadistica': { icon: BarChart3, pattern: 'dots' },
  'ingenieria-en-biotecnologia': { icon: Dna, pattern: 'chevrons' },
  economia: { icon: Coins, pattern: 'lines' },
  'administracion-de-empresas': { icon: Briefcase, pattern: 'arcs' },
  matematicas: { icon: Sigma, pattern: 'dots' },
};

/** Tamaño de letra que hace caber la palabra más larga junto a la flecha sin partirla (`cqw`: ancho del cuadro). */
const fitFont = (text: string): string => {
  const longest = Math.max(...text.split(' ').map((word) => word.length));
  return `min(${(70 / (longest * 0.57)).toFixed(1)}cqw, 1.5rem)`;
};

/** Un cuadro de carrera: franja del color oficial con su ícono y el nombre sobre hueso. Todo el cuadro es el enlace. */
export function ProgramCard({ program }: { program: Program }) {
  const [prefix, main] = program.lines;
  const { icon: Icon, pattern } = LOOK[program.slug];
  return (
    <a
      href={programUrl(program)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${program.name}: ver el programa en escuelaing.edu.co (abre en otra pestaña)`}
      className="program-card pressable flex h-full flex-col overflow-hidden rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
      style={{ ['--tile' as string]: program.color, containerType: 'inline-size' }}
    >
      <span className="program-band relative block aspect-[2/1] w-full">
        <CardPattern kind={pattern} className="absolute right-0 top-0 h-full text-white/25" />
        <Icon
          aria-hidden="true"
          strokeWidth={1.6}
          className="absolute left-[12%] top-[22%] h-[38%] w-auto text-white [filter:drop-shadow(0_1px_2px_rgb(0_0_0/0.45))]"
        />
      </span>
      <span className="flex min-h-24 flex-1 items-end justify-between gap-2 p-3 sm:p-3.5">
        <span className="flex min-w-0 flex-col">
          {prefix && (
            <span className="font-program font-medium leading-tight" style={{ fontSize: 'min(8.5cqw, 1rem)' }}>
              {prefix}
            </span>
          )}
          <span className="font-program font-extrabold leading-[1.02] tracking-[-0.025em]" style={{ fontSize: fitFont(main) }}>
            {main}
          </span>
        </span>
        <span className="program-arrow flex h-7 w-7 flex-none items-center justify-center rounded-full border" aria-hidden="true">
          <ArrowRight className="h-4 w-4" />
        </span>
      </span>
    </a>
  );
}
