import type { Lead, FieldError, ValidationResult } from '@/types';

const VALID_SPORTS = ['ciclismo', 'running', 'senderismo', 'gimnasio'] as const;

// ── Reglas individuales de validación ──────────────────────────────────────

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^3[0-9]{9}$/;

/**
 * Valida un campo individual del Lead.
 * Retorna un mensaje de error o undefined si el campo es válido.
 */
export function validateField(
  field: keyof Lead | string,
  value: unknown
): string | undefined {
  switch (field) {
    case 'name': {
      if (value === null || value === undefined || value === '') {
        return 'name: campo requerido';
      }
      const len = String(value).length;
      if (len < 3 || len > 100) {
        return 'name: longitud entre 3 y 100 caracteres';
      }
      return undefined;
    }

    case 'email': {
      if (value === null || value === undefined || value === '') {
        return 'email: campo requerido';
      }
      const str = String(value);
      if (!EMAIL_REGEX.test(str)) {
        return 'email: formato de correo electrónico inválido';
      }
      return undefined;
    }

    case 'phone': {
      if (value === null || value === undefined || value === '') {
        return 'phone: campo requerido';
      }
      if (!PHONE_REGEX.test(String(value))) {
        return 'phone: debe ser 10 dígitos comenzando por 3';
      }
      return undefined;
    }

    case 'age': {
      if (value === null || value === undefined || value === '') {
        return 'age: campo requerido';
      }
      const num = Number(value);
      if (!Number.isInteger(num) || num < 18 || num > 70) {
        return 'age: entero entre 18 y 70';
      }
      return undefined;
    }

    case 'sport': {
      if (value === null || value === undefined || value === '') {
        return 'sport: campo requerido';
      }
      if (!(VALID_SPORTS as readonly string[]).includes(String(value))) {
        return 'sport: valor no pertenece al conjunto de deportes permitidos';
      }
      return undefined;
    }

    case 'city': {
      if (value === null || value === undefined || value === '') {
        return 'city: campo requerido';
      }
      return undefined;
    }

    case 'estimatedPrice': {
      if (value === null || value === undefined || value === '') {
        return 'estimatedPrice: campo requerido';
      }
      const num = Number(value);
      if (!Number.isInteger(num) || num < 8000 || num > 15000) {
        return 'estimatedPrice: entero entre 8000 y 15000';
      }
      return undefined;
    }

    case 'coverage': {
      if (value === null || value === undefined || value === '') {
        return 'coverage: campo requerido';
      }
      return undefined;
    }

    default:
      return undefined;
  }
}

/** Campos requeridos del Lead */
const REQUIRED_FIELDS: (keyof Lead)[] = [
  'name', 'email', 'phone', 'age', 'sport', 'city', 'estimatedPrice', 'coverage',
];

/**
 * Valida un objeto Lead completo contra el schema definido.
 * No-bloqueante: nunca lanza excepciones; reporta TODOS los errores en una sola respuesta.
 *
 * @param lead - Objeto parcial o completo a validar
 * @returns ValidationResult con valid=true y errors=[] si todo es correcto,
 *          o valid=false con todos los FieldError encontrados
 */
export function validateLead(lead: Partial<Lead> | null | undefined): ValidationResult {
  const errors: FieldError[] = [];

  if (!lead) {
    return {
      valid: false,
      errors: [{ field: 'lead', message: 'lead: objeto requerido' }],
    };
  }

  for (const field of REQUIRED_FIELDS) {
    const value = lead[field];
    const error = validateField(field, value);
    if (error) {
      errors.push({ field, message: error });
    }
  }

  return { valid: errors.length === 0, errors };
}
