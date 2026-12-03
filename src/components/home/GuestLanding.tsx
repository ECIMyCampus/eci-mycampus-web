import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, GraduationCap, Lock, MapPin } from 'lucide-react';
import { PROGRAMS } from '../../lib/programs/programs';
import { LivingBackground } from '../brand/LivingBackground';
import { Button } from '../ui/Button';

/** Una puerta a una parte pública del campus. */
function DoorCard({ href, icon, title, text }: { href: string; icon: React.ReactNode; title: string; text: string }) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-3 rounded-control border border-line bg-surface-raised p-5 transition-colors duration-fast ease-out hover:border-line-strong"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-control bg-canvas text-accent-ink" aria-hidden="true">
        {icon}
      </span>
      <span className="flex items-center justify-between gap-2 text-base font-semibold text-ink">
        {title}
        <ArrowUpRight className="h-4 w-4 text-ink-subtle transition-transform duration-fast ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
      <span className="text-sm leading-relaxed text-ink-muted">{text}</span>
    </Link>
  );
}

/**
 * Portada del invitado: quien entra sin cuenta conoce el campus (mapa y carreras) y ve que los
 * eventos son de la comunidad. No pide ni muestra ningún dato de eventos.
 */
export function GuestLanding() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 pb-16 pt-8 sm:px-6 sm:pt-14">
      <LivingBackground photo="cancha" />

      <section className="max-w-3xl">
        <p className="text-sm font-medium text-accent-ink">Bienvenido</p>
        <h1 className="mt-2 text-balance font-program text-4xl font-bold leading-[1.04] tracking-[-0.025em] text-ink sm:text-6xl">
          Conoce el campus de la Escuela.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
          Explora los edificios, encuentra cómo llegar y descubre las carreras. Los eventos y las inscripciones son para la
          comunidad de la Escuela.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button href="/mapa">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Ver el mapa
          </Button>
          <Button href="/login" variant="secondary">
            Acceder con mi cuenta
          </Button>
        </div>
      </section>

      <section aria-label="Qué puedes explorar" className="grid gap-4 sm:grid-cols-3">
        <DoorCard
          href="/mapa"
          icon={<MapPin className="h-5 w-5" />}
          title="Mapa del campus"
          text="Edificios, lugares y servicios, y cómo llegar a pie, incluso sin escaleras."
        />
        <DoorCard
          href="/carreras"
          icon={<GraduationCap className="h-5 w-5" />}
          title="Carreras"
          text={`Conoce los ${PROGRAMS.length} programas de la Escuela y entra a la página de cada uno.`}
        />
        <div className="flex flex-col gap-3 rounded-control border border-dashed border-line-strong bg-canvas p-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-control bg-surface-raised text-ink-muted" aria-hidden="true">
            <Lock className="h-5 w-5" />
          </span>
          <h2 className="text-base font-semibold text-ink">Eventos de la comunidad</h2>
          <p className="text-sm leading-relaxed text-ink-muted">
            Radar en vivo, inscripciones y tu agenda se abren con tu cuenta de la Escuela.
          </p>
          <Link
            href="/login"
            className="mt-auto text-sm font-medium text-ink underline underline-offset-4 hover:text-accent-ink"
          >
            Acceder con Microsoft
          </Link>
        </div>
      </section>
    </div>
  );
}
