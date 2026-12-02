/**
 * Texto de la pantalla de bienvenida (primer ingreso). Vive en un solo archivo porque la Escuela
 * debe aprobar la redacción definitiva (pregunta PA-06): para cambiarlo basta con editar este
 * archivo y subir la versión.
 *
 * `DATA_CONSENT_VERSION` identifica el texto que la persona aceptó; el backend la guarda junto con
 * la fecha. Cada vez que cambie el contenido, sube la versión.
 */
export const DATA_CONSENT_VERSION = '2026-1';

export interface ConsentItem {
  /** Qué dato se usa. */
  what: string;
  /** Para qué se usa. */
  why: string;
}

export const CONSENT_COPY = {
  title: 'Antes de entrar',
  description: 'Es tu primera vez aquí. Revisa qué datos usamos y para qué, y confirma para crear tu perfil.',
  intro: 'ECI MyCampus usa estos datos de tu cuenta de la Escuela para que la aplicación funcione:',
  items: [
    { what: 'Tu nombre y tu correo institucional', why: 'para identificarte y mostrar tu nombre.' },
    { what: 'El identificador de tu cuenta de Microsoft', why: 'para reconocerte aunque cambie tu correo.' },
    { what: 'Tus inscripciones, favoritos y preguntas', why: 'para armar tu agenda y avisarte de los eventos.' },
    { what: 'Tu foto, carrera y semestre (opcionales)', why: 'solo si decides agregarlos a tu perfil.' },
  ] satisfies ConsentItem[],
  organizerNote: 'El organizador de un evento al que te inscribes ve tu nombre y tu correo.',
  checkbox: 'Autorizo el tratamiento de mis datos personales para estos fines, según la Ley 1581 de 2012.',
  policyLink: 'Cómo tratamos tus datos',
  submit: 'Continuar',
  submitting: 'Creando tu perfil…',
  decline: 'Ahora no',
} as const;
