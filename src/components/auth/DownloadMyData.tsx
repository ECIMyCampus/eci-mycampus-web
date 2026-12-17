'use client';

import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { toast } from 'sonner';
import { api } from '../../lib/api';
import { formatApiError } from '../events/api-error';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

export const MY_DATA_FILE = 'mis-datos-eci-mycampus.json';

/** Descarga una copia de lo que la aplicación guarda sobre la persona (derecho de acceso, Ley 1581 de 2012). */
export function DownloadMyData() {
  const [downloading, setDownloading] = useState(false);

  const onDownload = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      const data = await api.downloadMyData();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = MY_DATA_FILE;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      toast.success('Descargamos tus datos.');
    } catch (cause) {
      toast.error(formatApiError(cause, 'No pudimos preparar tus datos. Inténtalo de nuevo.'));
    } finally {
      setDownloading(false);
    }
  };

  return (
    <Card as="section" aria-labelledby="mis-datos" className="p-4 sm:p-5">
      <h2 id="mis-datos" className="text-sm font-semibold text-ink">
        Tus datos
      </h2>
      <p className="mt-1 text-xs text-ink-muted">
        Descarga una copia de los datos que ECI MyCampus guarda sobre ti: tu perfil, inscripciones, favoritos y preguntas.
      </p>
      <Button variant="secondary" size="sm" className="mt-3" onClick={onDownload} disabled={downloading} aria-busy={downloading}>
        <Download className="h-4 w-4" aria-hidden="true" />
        {downloading ? 'Preparando…' : 'Descargar mis datos'}
      </Button>
    </Card>
  );
}
