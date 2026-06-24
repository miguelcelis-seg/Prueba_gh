import { SPORTS_REGISTRY } from '@/config/sports';
import type { SportType } from '@/types';

/**
 * Calcula el ageFactor según el rango de edad.
 * - age < 25  → 0.95 (descuento por juventud)
 * - age > 45  → 1.25 (recargo por mayor probabilidad de lesión)
 * - [25, 45]  → 1.0  (factor neutro)
 */
function getAgeFactor(age: number): number {
  if (age < 25) return 0.95;
  if (age > 45) return 1.25;
  return 1.0;
}

/**
 * Calcula la prima estimada mensual en COP.
 *
 * @param age     - Edad del asegurado, entero en [18, 70]
 * @param sportId - Disciplina deportiva (SportType o string desconocido)
 * @returns Prima estimada en COP, entero acotado en [8000, 15000]
 * @throws {RangeError} Si age < 18 o age > 70
 */
export function calculateEstimatedPremium(
  age: number,
  sportId: SportType | string
): number {
  if (age < 18 || age > 70) {
    throw new RangeError(
      `La edad debe ser un entero entre 18 y 70 años. Recibido: ${age}`
    );
  }

  const sport = SPORTS_REGISTRY[sportId as SportType];

  // SportId desconocido → tarifa de contingencia
  if (!sport) return 12000;

  const ageFactor = getAgeFactor(age);
  const rawPremium = Math.round(sport.basePrice * sport.riskFactor * ageFactor);

  // Acotar al rango de negocio [8000, 15000]
  return Math.max(8000, Math.min(15000, rawPremium));
}
