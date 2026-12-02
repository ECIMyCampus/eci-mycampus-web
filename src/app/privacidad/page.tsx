import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Privacidad y cookies | ECI-MyCampus',
  description:
    'Qué datos usa ECI MyCampus, para qué, qué cookies guarda, qué servicios de terceros carga y cómo ejercer tus derechos como titular de datos.',
};

/** Política oficial de la Escuela y canal de contacto: se muestran solo si están definidos (ver .env.example). */
const POLICY_URL = process.env.NEXT_PUBLIC_DATA_POLICY_URL;
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_DATA_CONTACT_EMAIL;
const SCHOOL_URL = 'https://www.escuelaing.edu.co';
const UPDATED = '2 de diciembre de 2026';

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="space-y-3">
      <h2 id={id} className="font-program text-2xl font-bold tracking-[-0.015em] text-ink">
        {title}
      </h2>
      <div className="space-y-3 text-base leading-relaxed text-ink-muted">{children}</div>
    </section>
  );
}

const link = 'font-medium text-accent-ink underline-offset-4 hover:text-ink hover:underline';

/**
 * Privacidad y cookies. Describe lo que la aplicación hace de verdad (los datos que usa, la cookie de sesión y lo que carga de
 * terceros) y remite a la política de tratamiento de datos de la Escuela, que es la que manda. No sustituye ese documento.
 */
export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
      <Link
        href="/"
        className="-ml-2 inline-flex min-h-9 items-center gap-1.5 rounded-control px-2 text-sm text-ink-muted transition-colors duration-fast ease-out hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Inicio
      </Link>

      <h1 className="mt-4 text-balance font-program text-4xl font-bold leading-[1.05] tracking-[-0.025em] text-ink sm:text-5xl">
        Privacidad y cookies
      </h1>
      <p className="mt-3 text-sm text-ink-subtle">Actualizado el {UPDATED}</p>

      <div className="mt-10 space-y-10">
        <Section id="que-es" title="Qué es ECI MyCampus">
          <p>
            ECI MyCampus es una aplicación para la comunidad de la Escuela Colombiana de Ingeniería Julio Garavito: muestra
            lo que pasa en el campus, el mapa, los programas de pregrado y tus inscripciones a actividades.
          </p>
          <p>
            Puedes entrar como invitado y ver el mapa, los lugares del campus y las carreras sin darnos ningún dato
            personal. Los eventos, las inscripciones y tu agenda son para la comunidad: se abren con tu cuenta de la Escuela.
          </p>
        </Section>

        <Section id="datos" title="Qué datos usamos y para qué">
          <p>
            La primera vez que entras con Microsoft te explicamos estos datos y te pedimos tu autorización antes de crear tu
            perfil. Si no aceptas, no guardamos nada.
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <span className="text-ink">Tu nombre y tu correo institucional</span>, cuando accedes con Microsoft: para
              identificarte y mostrarte tu perfil.
            </li>
            <li>
              <span className="text-ink">El identificador de tu cuenta de Microsoft</span>: para reconocerte aunque cambie tu
              correo. No guardamos tu contraseña ni las credenciales de Microsoft.
            </li>
            <li>
              <span className="text-ink">Tu foto de Microsoft</span>, solo si decides usarla en tu perfil. Si no, mostramos tus
              iniciales.
            </li>
            <li>
              <span className="text-ink">Tu carrera y tu semestre</span>, si los eliges en tu perfil. Son opcionales y la
              Escuela no los verifica: sirven para organizar tu perfil. También tu facultad y tus intereses, si están en él.
            </li>
            <li>
              <span className="text-ink">Tus inscripciones, favoritos, preguntas y reportes</span> sobre actividades: para tu
              agenda, para llevar la cuenta de los cupos y para que la comunidad pueda preguntar y avisar de problemas.
            </li>
            <li>
              <span className="text-ink">Un registro de acciones importantes</span> (ingresos, aprobaciones, cambios de
              permisos, asistencias y exportaciones), con la dirección IP desde la que se hicieron: para la seguridad de la
              aplicación. Se conserva 6 meses y luego se borra.
            </li>
          </ul>
          <p>
            <span className="text-ink">Quién ve tus datos.</span> El organizador de una actividad a la que te inscribes ve tu
            nombre y tu correo. Las personas que la Escuela designa como aprobadoras ven las solicitudes de actividades, con
            el nombre de quien las envía, y atienden los reportes. Los demás integrantes de la comunidad no ven tu correo ni
            tu perfil.
          </p>
          <p>No vendemos tus datos ni los usamos para publicidad. No hay analítica ni seguimiento de terceros.</p>
        </Section>

        <Section id="ubicacion" title="Tu ubicación">
          <p>
            Si usas «cómo llegar» y el navegador te lo permite, tu ubicación se usa solo en tu dispositivo para marcar tu
            punto de partida. No la guardamos ni la enviamos a nuestros servidores. Si no la permites, eliges el punto de
            partida a mano.
          </p>
        </Section>

        <Section id="cookies" title="Cookies y almacenamiento">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <span className="text-ink">Cookie de sesión.</span> La usamos solo para mantener tu sesión abierta. Es necesaria
              para que la aplicación funcione, la página web no puede leerla (HttpOnly) y se borra al cerrar sesión.
            </li>
            <li>
              <span className="text-ink">Almacenamiento de la sesión del navegador.</span> Recuerda, mientras la pestaña
              siga abierta, que ya viste la pantalla de carga.
            </li>
            <li>
              <span className="text-ink">Tu elección sobre el mapa.</span> Si aceptas cargar el mapa, guardamos esa elección
              en este navegador para no preguntarte cada vez.
            </li>
          </ul>
          <p>
            No usamos cookies de analítica, de publicidad ni de seguimiento. Las tipografías se sirven desde la propia
            aplicación, sin pedirlas a otros sitios.
          </p>
        </Section>

        <Section id="terceros" title="Servicios de terceros">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <span className="text-ink">Mapbox</span> dibuja el mapa del campus. Al cargarlo, tu navegador se conecta con
              Mapbox y le llegan datos técnicos de la conexión, como tu dirección IP. No le enviamos tus datos de cuenta. Por
              eso te pedimos que aceptes antes de cargar el mapa.
            </li>
            <li>
              <span className="text-ink">Microsoft</span> verifica tu identidad cuando accedes con tu cuenta de la Escuela.
              Nunca vemos tu contraseña.
            </li>
            <li>
              <span className="text-ink">Resend</span> envía los correos de la aplicación: la confirmación y la cancelación de
              tus inscripciones y, si no los apagas en tu perfil, los recordatorios. Para enviarlos recibe tu correo y tu
              nombre.
            </li>
          </ul>
        </Section>

        <Section id="derechos" title="Tus derechos">
          <p>
            Según la Ley 1581 de 2012 (Habeas Data) puedes conocer, actualizar y rectificar tus datos; pedir prueba de la
            autorización que diste; saber el uso que se les ha dado; revocar la autorización o pedir que se supriman; y
            presentar quejas ante la Superintendencia de Industria y Comercio.
          </p>
          <p>
            Desde tu perfil puedes descargar una copia de tus datos y apagar los recordatorios por correo. Los perfiles los
            gestiona la Escuela: por eso no hay un botón para borrar la cuenta; si quieres que se supriman tus datos,
            pídelo al contacto de datos de la Escuela y ellos lo atienden.
          </p>
          <p>
            El tratamiento de datos personales se rige por la política de tratamiento de datos de la Escuela
            {POLICY_URL ? (
              <>
                :{' '}
                <a href={POLICY_URL} target="_blank" rel="noopener noreferrer" className={link}>
                  léela aquí
                </a>
                .
              </>
            ) : (
              <>
                , que puedes consultar en{' '}
                <a href={SCHOOL_URL} target="_blank" rel="noopener noreferrer" className={link}>
                  escuelaing.edu.co
                </a>
                .
              </>
            )}
          </p>
          {CONTACT_EMAIL && (
            <p>
              Para ejercer tus derechos escribe a{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className={link}>
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          )}
        </Section>

        <Section id="seguridad" title="Seguridad">
          <p>
            Tu sesión se mantiene con un token que vive solo en la memoria de la página y se renueva con la cookie de sesión.
            No guardamos contraseñas: el acceso lo resuelve Microsoft.
          </p>
        </Section>
      </div>
    </div>
  );
}
