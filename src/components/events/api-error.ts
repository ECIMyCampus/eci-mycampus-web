import { ApiRequestError } from '../../lib/api';

function formatWaitDuration(seconds: number): string {
  const rounded = Math.max(1, Math.ceil(seconds));
  if (rounded < 60) {
    return `${rounded} ${rounded === 1 ? 'segundo' : 'segundos'}`;
  }
  const minutes = Math.ceil(rounded / 60);
  return `${minutes} ${minutes === 1 ? 'minuto' : 'minutos'}`;
}

/**
 * Devuelve un mensaje en español seguro para mostrar en pantalla: solo expone `error.message`
 * cuando proviene de `ApiRequestError` y, ante un 429, indica cuánto esperar según `retryAfterSeconds`.
 */
export function formatApiError(error: unknown, fallback: string): string {
  if (!(error instanceof ApiRequestError)) {
    return fallback;
  }

  const baseMessage = error.message.trim() || fallback;
  if (error.status === 429 && error.retryAfterSeconds && error.retryAfterSeconds > 0) {
    const waitLabel = formatWaitDuration(error.retryAfterSeconds);
    if (/\d+\s*(segundo|segundos|minuto|minutos)\b/i.test(baseMessage)) {
      return baseMessage;
    }
    const separator = baseMessage.endsWith('.') ? ' ' : '. ';
    return `${baseMessage}${separator}Espera ${waitLabel} antes de volver a intentarlo.`;
  }

  return baseMessage;
}
