import { Suspense } from 'react';
import { WelcomeForm } from '../../components/auth/WelcomeForm';

export const metadata = {
  title: 'Bienvenida | ECI-MyCampus',
  robots: { index: false, follow: false },
};

export default function WelcomePage() {
  // useSearchParams (el destino al que volver) exige un límite de Suspense para prerenderizar.
  return (
    <Suspense>
      <WelcomeForm />
    </Suspense>
  );
}
