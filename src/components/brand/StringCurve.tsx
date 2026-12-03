import React from 'react';

const SIZE = 600;
const STEPS = 18;

/**
 * La curva de rectas del logo de la Escuela, dibujada a trazos finos: cada línea une un punto del eje
 * horizontal con uno del vertical y entre todas forman la curva. Es solo decorativa; el color y la
 * opacidad los pone quien la usa.
 */
export function StringCurve({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      preserveAspectRatio="xMaxYMax meet"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className={className}
    >
      {Array.from({ length: STEPS + 1 }, (_, index) => {
        const offset = (SIZE / STEPS) * index;
        return (
          <line key={index} x1={offset} y1={SIZE} x2={SIZE} y2={SIZE - offset} vectorEffect="non-scaling-stroke" />
        );
      })}
    </svg>
  );
}
