import { LivingBackground } from '../../../components/brand/LivingBackground';
import { EventDetail } from '../../../components/events/EventDetail';
import { RequireSession } from '../../../components/auth/RequireSession';

// Los eventos son de la comunidad: no se indexan y exigen sesión.
export const metadata = { title: 'Actividad | ECI-MyCampus', robots: { index: false, follow: false } };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <RequireSession returnTo={`/eventos/${encodeURIComponent(id)}`}>
      <LivingBackground photo="coliseo" />
      <EventDetail id={id} />
    </RequireSession>
  );
}
