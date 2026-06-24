import React, { createContext, useContext, useReducer } from 'react';
import type { Lead, SportType, WizardState } from '@/types';
import { INITIAL_WIZARD_STATE } from '@/types';

// ── Acciones del Wizard ─────────────────────────────────────────────────────

type WizardAction =
  | { type: 'SET_AGE';   payload: number }
  | { type: 'SET_SPORT'; payload: SportType }
  | { type: 'SET_CITY';  payload: string }
  | { type: 'SET_PRICE'; payload: number }
  | { type: 'SET_LEAD';  payload: Lead }
  | { type: 'SET_QUOTE'; payload: string }
  | { type: 'RESET' };

// ── Reducer ─────────────────────────────────────────────────────────────────

function wizardReducer(state: WizardState, action: WizardAction): WizardState {
  switch (action.type) {
    case 'SET_AGE':
      return { ...state, age: action.payload };
    case 'SET_SPORT':
      return { ...state, sport: action.payload };
    case 'SET_CITY':
      return { ...state, city: action.payload };
    case 'SET_PRICE':
      return { ...state, estimatedPrice: action.payload };
    case 'SET_LEAD':
      return { ...state, lead: action.payload };
    case 'SET_QUOTE':
      return { ...state, quoteId: action.payload };
    case 'RESET':
      return { ...INITIAL_WIZARD_STATE };
    default:
      return state;
  }
}

// ── Contexto ─────────────────────────────────────────────────────────────────

interface WizardContextValue {
  state: WizardState;
  dispatch: React.Dispatch<WizardAction>;
}

const WizardContext = createContext<WizardContextValue | null>(null);

// ── Provider ─────────────────────────────────────────────────────────────────

export function WizardProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(wizardReducer, INITIAL_WIZARD_STATE);

  return (
    <WizardContext.Provider value={{ state, dispatch }}>
      {children}
    </WizardContext.Provider>
  );
}

// ── Hook ─────────────────────────────────────────────────────────────────────

/**
 * Hook para consumir el WizardContext.
 * Lanza un error descriptivo si se usa fuera del WizardProvider.
 */
export function useWizard(): WizardContextValue {
  const ctx = useContext(WizardContext);
  if (!ctx) {
    throw new Error('useWizard debe usarse dentro de un <WizardProvider>');
  }
  return ctx;
}
