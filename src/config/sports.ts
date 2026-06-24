import type { SportConfig, SportType } from '@/types';

/** Registro de deportes con configuración de precios y riesgo */
export const SPORTS_REGISTRY: Record<SportType, SportConfig> = {
  gimnasio: {
    id: 'gimnasio',
    label: 'Gimnasio',
    icon: 'dumbbell',
    basePrice: 8000,
    riskFactor: 0.9,
  },
  running: {
    id: 'running',
    label: 'Running',
    icon: 'running',
    basePrice: 9000,
    riskFactor: 1.0,
  },
  senderismo: {
    id: 'senderismo',
    label: 'Senderismo',
    icon: 'mountain',
    basePrice: 10000,
    riskFactor: 1.1,
  },
  ciclismo: {
    id: 'ciclismo',
    label: 'Ciclismo',
    icon: 'bicycle',
    basePrice: 11000,
    riskFactor: 1.2,
  },
};

/** Ciudades principales de Colombia disponibles en el simulador */
export const CITIES: string[] = [
  'Bogotá',
  'Medellín',
  'Cali',
  'Manizales',
  'Bucaramanga',
  'Barranquilla',
  'Pereira',
  'Cúcuta',
];
