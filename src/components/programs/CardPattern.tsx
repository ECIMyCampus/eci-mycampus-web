import React from 'react';

export type PatternKind = 'arcs' | 'dots' | 'lines' | 'chevrons' | 'waves';

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const SHAPES: Record<PatternKind, React.ReactNode> = {
  arcs: range(4).map((i) => <circle key={i} cx="120" cy="90" r={32 + i * 18} />),
  dots: range(20).map((i) => <circle key={i} cx={52 + (i % 5) * 14} cy={14 + Math.floor(i / 5) * 14} r="2.4" fill="currentColor" stroke="none" />),
  lines: range(7).map((i) => <path key={i} d={`M${34 + i * 13} 64L${88 + i * 13} 10`} />),
  chevrons: range(3).map((i) => <path key={i} d={`M${48 + i * 24} 0l36 36-36 36`} strokeWidth="9" />),
  waves: range(5).map((i) => <path key={i} d={`M${20 + i * 12} 0C${50 + i * 12} 34 ${40 + i * 12} 62 ${96 + i * 12} 90`} />),
};

/** Figura de la esquina de cada cuadro. Es solo decorativa; el color lo pone quien la usa. */
export function CardPattern({ kind, className }: { kind: PatternKind; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 120 90"
      preserveAspectRatio="xMaxYMin meet"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
    >
      {SHAPES[kind]}
    </svg>
  );
}
