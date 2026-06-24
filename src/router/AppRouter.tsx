import { Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage }   from '@/pages/LandingPage/LandingPage';
import { Simulator }     from '@/pages/Simulator/Simulator';
import { LeadForm }      from '@/pages/LeadForm/LeadForm';
import { SuccessScreen } from '@/pages/SuccessScreen/SuccessScreen';
import { useWizard }     from '@/context/WizardContext';

/**
 * Guard de ruta para /registro:
 * Redirige a /simulador si no hay estimatedPrice en el estado.
 */
function RequirePrice({ children }: { children: React.ReactNode }) {
  const { state } = useWizard();
  if (state.estimatedPrice === null) {
    return <Navigate to="/simulador" replace />;
  }
  return <>{children}</>;
}

/**
 * Guard de ruta para /confirmacion:
 * Redirige a /simulador si no hay quoteId en el estado.
 */
function RequireQuote({ children }: { children: React.ReactNode }) {
  const { state } = useWizard();
  if (!state.quoteId) {
    return <Navigate to="/simulador" replace />;
  }
  return <>{children}</>;
}

export function AppRouter() {
  return (
    <Routes>
      <Route path="/"            element={<LandingPage />} />
      <Route path="/simulador"   element={<Simulator />} />
      <Route path="/registro"    element={
        <RequirePrice>
          <LeadForm />
        </RequirePrice>
      } />
      <Route path="/confirmacion" element={
        <RequireQuote>
          <SuccessScreen />
        </RequireQuote>
      } />
      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
