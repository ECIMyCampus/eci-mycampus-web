import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CalendarDays, GraduationCap, LucideIcon, MapPin } from 'lucide-react';
import { PROGRAMS } from '../../lib/programs/programs';
import { cn } from '../../lib/utils';
import { Button } from '../ui/Button';

interface PhotoCardProps {
  href: string;
  icon: LucideIcon;
  title: string;
  text: string;
  photo: string;
  /** Punto de la foto que debe quedar a la vista al recortarla. */
  position: string;
  sizes: string;
  className?: string;
  children?: React.ReactNode;
}

/** Una puerta a una parte del campus: la foto de fondo y el texto sobre su mitad oscura. Todo el cuadro es el enlace. */
function PhotoCard({ href, icon: Icon, title, text, photo, position, sizes, className, children }: PhotoCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        'group relative isolate flex min-h-60 flex-col justify-end overflow-hidden rounded-2xl border border-white/15 p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink sm:min-h-72 sm:p-6',
        className,
      )}
    >
      <Image
        src={photo}
        alt=""
        fill
        quality={90}
        sizes={sizes}
        className="-z-20 object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transform-none"
        style={{ objectPosition: position }}
      />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/95 via-black/60 to-black/10" />
      {children}
      <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/80 text-white">
        <Icon className="h-5 w-5" />
      </span>
      <span className="mt-3 block text-2xl font-bold tracking-[-0.02em] text-white">{title}</span>
      <span className="mt-2 flex items-end justify-between gap-3">
        <span className="max-w-xs text-sm leading-relaxed text-white/80">{text}</span>
        <span
          aria-hidden="true"
          className="flex h-9 w-9 flex-none items-center justify-center rounded-full border border-white/70 text-white transition-colors duration-fast ease-out group-hover:bg-white group-hover:text-black"
        >
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </span>
    </Link>
  );
}

/**
 * Portada del invitado: quien entra sin cuenta conoce el campus (mapa y carreras) y ve que los
 * eventos son de la comunidad. No pide ni muestra ningún dato de eventos.
 */
export function GuestLanding() {
  return (
    <div className="relative isolate">
      {/* El atardecer del campus llena la portada y se funde con el fondo de la app. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] sm:h-[42rem]">
        <Image
          src="/brand/fotos/atardecer-4k.webp"
          alt=""
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: '50% 60%' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-canvas/80 via-canvas/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-canvas to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-16">
        <section className="max-w-2xl">
          <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.35em] text-white">
            <span aria-hidden="true" className="h-0.5 w-12 bg-accent" />
            Bienvenido
          </p>
          <h1 className="mt-5 text-5xl font-extrabold leading-[1.02] tracking-[-0.035em] text-white sm:text-7xl">
            <span className="block">Tu campus.</span> <span className="block text-[#ff4a50]">Tu mundo.</span>
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/90 sm:text-lg">
            Explora, conecta y descubre todo lo que la Escuela tiene para ti.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/mapa" className="min-h-12 rounded-2xl px-6">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Explorar el campus
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href="/carreras" variant="ghost" className="min-h-12 rounded-2xl border border-white/80 px-6 text-white">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              Ver carreras
            </Button>
          </div>
        </section>

        <section aria-label="Qué puedes explorar" className="mt-14 grid gap-4 sm:mt-20 md:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr]">
          <PhotoCard
            href="/mapa"
            icon={MapPin}
            title="Mapa del campus"
            text="Encuentra edificios, servicios y rutas a pie, incluso sin escaleras."
            photo="/brand/fotos/laguna-4k.webp"
            position="50% 45%"
            sizes="(min-width: 1024px) 32rem, (min-width: 768px) 100vw, 100vw"
            className="md:col-span-2 lg:col-span-1"
          >
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#ff4a50] to-transparent" />
          </PhotoCard>
          <PhotoCard
            href="/carreras"
            icon={GraduationCap}
            title="Carreras"
            text={`Conoce los ${PROGRAMS.length} programas de la Escuela.`}
            photo="/brand/fotos/fachada-4k.webp"
            position="50% 15%"
            sizes="(min-width: 1024px) 18rem, (min-width: 768px) 50vw, 100vw"
          />
          <PhotoCard
            href="/login"
            icon={CalendarDays}
            title="Vida en la Escuela"
            text="Eventos, inscripciones y agenda: accede con tu cuenta de la Escuela."
            photo="/brand/fotos/jardin-prado-4k.webp"
            position="50% 25%"
            sizes="(min-width: 1024px) 18rem, (min-width: 768px) 50vw, 100vw"
          />
        </section>
      </div>
    </div>
  );
}
