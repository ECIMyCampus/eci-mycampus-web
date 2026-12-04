import Image from 'next/image';
import { CampusGlitch } from '../../components/brand/CampusGlitch';
import { LivingBackground } from '../../components/brand/LivingBackground';
import { ProgramsExplorer } from '../../components/programs/ProgramsExplorer';

export const metadata = {
  title: 'Carreras | ECI-MyCampus',
  description: 'Los programas de pregrado de la Escuela, cada uno con su color. Búscalos y entra a la página de cada uno.',
};

export default function Page() {
  return (
    <div className="relative isolate">
      <LivingBackground />
      <CampusGlitch />
      {/* El edificio E asoma arriba a la derecha y se funde con el fondo. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 -z-10 h-72 w-full opacity-35 sm:h-96 md:w-3/5 md:opacity-60 [mask-image:radial-gradient(100%_100%_at_100%_0%,#000_35%,transparent_85%)]"
      >
        <Image src="/brand/edificio-e.jpg" alt="" fill priority sizes="(min-width: 768px) 60vw, 100vw" className="object-cover" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pt-14">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-ink-muted">Programas académicos</p>
        <h1 className="mt-3 text-4xl leading-[1.02] tracking-tight text-ink sm:text-6xl">
          <span className="block font-light">Conoce nuestras</span> <span className="block font-extrabold">carreras</span>
        </h1>
        <div aria-hidden="true" className="mt-4 h-1 w-16 rounded-full bg-accent" />
        <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted">
          Trece programas de pregrado, cada uno con su color. Búscalos y entra a la página de la Escuela para conocer el
          que te interesa.
        </p>
        <div className="mt-8">
          <ProgramsExplorer />
        </div>
      </div>
    </div>
  );
}
