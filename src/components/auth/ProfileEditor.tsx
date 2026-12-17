'use client';

import React, { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { api } from '../../lib/api';
import { formatApiError } from '../events/api-error';
import { PROGRAMS } from '../../lib/programs/programs';
import { AuthUser, ProfileUpdate } from '../../types';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { CheckboxField, SelectField } from '../ui/Field';
import { FormError } from './AuthShell';

/** Semestres que se pueden elegir (1 a 14). */
const SEMESTERS = Array.from({ length: 14 }, (_, index) => ({ value: String(index + 1), label: `Semestre ${index + 1}` }));
const PROGRAM_OPTIONS = PROGRAMS.map((program) => ({ value: program.name, label: program.name }));

interface ProfileEditorProps {
  user: AuthUser;
  /** Se llama con lo guardado, para que la pantalla y la sesión muestren los datos nuevos. */
  onSaved: (patch: Partial<AuthUser>) => void;
}

/**
 * Lo que la persona puede editar de su perfil: carrera y semestre (opcionales y sin verificar), si se usa su
 * foto de Microsoft y si quiere recordatorios por correo. No hay opción de borrar la cuenta: los perfiles
 * los gestiona la Escuela.
 */
export function ProfileEditor({ user, onSaved }: ProfileEditorProps) {
  const initial = useMemo(
    () => ({
      program: user.academicProgram ?? '',
      semester: user.semester ? String(user.semester) : '',
      usePhoto: user.useMicrosoftPhoto ?? true,
      reminders: user.emailReminders ?? true,
    }),
    [user.academicProgram, user.semester, user.useMicrosoftPhoto, user.emailReminders],
  );

  const [program, setProgram] = useState(initial.program);
  const [semester, setSemester] = useState(initial.semester);
  const [usePhoto, setUsePhoto] = useState(initial.usePhoto);
  const [reminders, setReminders] = useState(initial.reminders);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const hasPhoto = Boolean(user.avatarUrl);
  const dirty =
    program !== initial.program ||
    semester !== initial.semester ||
    usePhoto !== initial.usePhoto ||
    reminders !== initial.reminders;

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!dirty || saving) return;
    const body: ProfileUpdate = {
      academicProgram: program || null,
      semester: semester ? Number(semester) : null,
      useMicrosoftPhoto: usePhoto,
      emailReminders: reminders,
    };
    setSaving(true);
    setError(null);
    try {
      await api.updateProfile(body);
      onSaved({
        academicProgram: body.academicProgram,
        semester: body.semester,
        useMicrosoftPhoto: body.useMicrosoftPhoto,
        emailReminders: body.emailReminders,
      });
      toast.success('Guardamos tu perfil.');
    } catch (cause) {
      setError(formatApiError(cause, 'No pudimos guardar tu perfil. Inténtalo de nuevo.'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card as="section" aria-labelledby="editar-perfil" className="p-4 sm:p-5">
      <h2 id="editar-perfil" className="text-sm font-semibold text-ink">
        Tu perfil
      </h2>
      <p className="mt-1 text-xs text-ink-muted">
        Estos datos son opcionales y los eliges tú: la Escuela no los verifica.
      </p>

      <form onSubmit={onSubmit} noValidate className="mt-4 space-y-4">
        <FormError message={error} />

        <SelectField
          label="Carrera"
          optional
          placeholder="Sin elegir"
          options={PROGRAM_OPTIONS}
          value={program}
          onChange={(event) => setProgram(event.target.value)}
        />
        <SelectField
          label="Semestre"
          optional
          placeholder="Sin elegir"
          options={SEMESTERS}
          value={semester}
          onChange={(event) => setSemester(event.target.value)}
        />

        <div className="space-y-1">
          <CheckboxField
            label="Usar mi foto de Microsoft"
            checked={hasPhoto && usePhoto}
            disabled={!hasPhoto}
            onChange={(event) => setUsePhoto(event.target.checked)}
          />
          <p className="pl-8 text-xs text-ink-subtle">
            {hasPhoto
              ? 'Si la apagas, se muestran tus iniciales.'
              : 'Tu cuenta de Microsoft no tiene foto: se muestran tus iniciales.'}
          </p>
        </div>

        <div className="space-y-1">
          <CheckboxField
            label="Recibir recordatorios de mis eventos por correo"
            checked={reminders}
            onChange={(event) => setReminders(event.target.checked)}
          />
          <p className="pl-8 text-xs text-ink-subtle">
            La confirmación y la cancelación de tus inscripciones te llegan siempre. Los avisos dentro de la aplicación no cambian.
          </p>
        </div>

        <Button type="submit" disabled={!dirty || saving} aria-busy={saving}>
          {saving ? 'Guardando…' : 'Guardar cambios'}
        </Button>
      </form>
    </Card>
  );
}
