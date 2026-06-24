// ============================================================
// TIPOS Y MODELOS DE DATOS — AVENTURA SEGURA
// ============================================================

/** Disciplinas deportivas soportadas */
export type SportType = 'ciclismo' | 'running' | 'senderismo' | 'gimnasio';

/** Configuración de precio y riesgo para cada deporte */
export interface SportConfig {
  id: SportType;
  label: string;       // nombre en español, primera letra en mayúscula
  icon: string;        // nombre del ícono (usado en componente)
  basePrice: number;   // precio base en COP
  riskFactor: number;  // multiplicador de riesgo
}

/** Datos del usuario interesado (lead de captación) */
export interface Lead {
  name: string;                    // min 3, max 100 chars
  email: string;                   // formato válido
  phone: string;                   // patrón ^3[0-9]{9}$
  age: number;                     // entero en [18, 70]
  sport: SportType;
  city: string;
  estimatedPrice: number;          // entero en [8000, 15000]
  coverage: "$20'000.000 COP";     // valor fijo
  interested: true;                // siempre true
}

/** Estado global del Wizard */
export interface WizardState {
  age: number | null;
  sport: SportType | null;
  city: string | null;
  estimatedPrice: number | null;
  lead: Lead | null;
  quoteId: string | null;   // formato SB-AVENTURA-XXXXX
}

/** Error de un campo específico */
export interface FieldError {
  field: keyof Lead | string;
  message: string;
}

/** Resultado de validación del Validator */
export interface ValidationResult {
  valid: boolean;
  errors: FieldError[];
}

/** Estado inicial del Wizard */
export const INITIAL_WIZARD_STATE: WizardState = {
  age: null,
  sport: null,
  city: null,
  estimatedPrice: null,
  lead: null,
  quoteId: null,
};
