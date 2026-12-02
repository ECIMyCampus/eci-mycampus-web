import React from 'react';
import Image from 'next/image';
import { cn } from '../../lib/utils';

/** Logotipo oficial de la Escuela, en blanco (la app es oscura). Los archivos vienen recortados a su contenido. */
const VARIANTS = {
  /** Sin la leyenda lateral: para tamaños pequeños, como la barra superior. */
  compact: { src: '/brand/escuela-logo.png', width: 640, height: 359 },
  /** Con «Vigilada MinEducación»: la versión completa, para donde el logo se ve grande. */
  full: { src: '/brand/escuela-logo-vigilada.png', width: 640, height: 319 },
} as const;

export const SCHOOL_NAME = 'Escuela Colombiana de Ingeniería Julio Garavito';

interface SchoolLogoProps {
  variant?: keyof typeof VARIANTS;
  /** El tamaño lo pone quien lo usa, normalmente con la altura (`h-8`). */
  className?: string;
  priority?: boolean;
}

export function SchoolLogo({ variant = 'compact', className, priority = false }: SchoolLogoProps) {
  const logo = VARIANTS[variant];
  return (
    <Image
      src={logo.src}
      alt={SCHOOL_NAME}
      width={logo.width}
      height={logo.height}
      priority={priority}
      sizes="(min-width: 640px) 120px, 90px"
      className={cn('h-auto w-auto select-none', className)}
    />
  );
}
