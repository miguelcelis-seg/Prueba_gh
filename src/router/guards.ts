import { redirect } from 'react-router-dom';
import type { WizardState } from '@/types';

/**
 * Guard para la ruta /registro.
 * Redirige a /simulador si no hay una Prima_Estimada calculada.
 */
export function requirePrice(wizardState: WizardState) {
  if (wizardState.estimatedPrice === null) {
    return redirect('/simulador');
  }
  return null;
}

/**
 * Guard para la ruta /confirmacion.
 * Redirige a /simulador si no hay un Quote_ID generado.
 */
export function requireQuote(wizardState: WizardState) {
  if (!wizardState.quoteId) {
    return redirect('/simulador');
  }
  return null;
}
