import React from 'react';
import type { SportConfig } from '@/types';
import styles from './SportCard.module.css';

// Íconos SVG inline para cada deporte
const SPORT_ICONS: Record<string, React.ReactNode> = {
  bicycle: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M5 20.5A3.5 3.5 0 1 1 8.5 17H10l2-8h2.5l2 4H19a3.5 3.5 0 1 1-3.5 3.5H14l-1-4h-1.5l-1.5 6H5zM5 14a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm14 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm-4-6h-3l1 4h3.5l-1.5-4z"/>
    </svg>
  ),
  running: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M13.49 5.48c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm-3.6 13.9l1-4.4 2.1 2v6h2v-7.5l-2.1-2 .6-3c1.3 1.5 3.3 2.5 5.5 2.5v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1l-5.2 2.2v4.7h2v-3.4l1.8-.7-1.6 8.1-4.9-1-.4 2 7 1.4z"/>
    </svg>
  ),
  mountain: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M14 6l-1-2H5v17h2v-7h5l1 2h7V6h-6zm4 8h-4l-1-2H7V6h5l1 2h5v6z"/>
    </svg>
  ),
  dumbbell: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29l-1.43-1.43z"/>
    </svg>
  ),
};

interface SportCardProps {
  sport: SportConfig;
  isSelected: boolean;
  onSelect: (id: SportConfig['id']) => void;
}

export function SportCard({ sport, isSelected, onSelect }: SportCardProps) {
  return (
    <button
      type="button"
      className={`${styles.card} ${isSelected ? styles.selected : ''}`}
      onClick={() => onSelect(sport.id)}
      aria-label={`Seleccionar disciplina ${sport.label}`}
      aria-pressed={isSelected}
    >
      <span className={styles.iconWrapper}>
        {SPORT_ICONS[sport.icon] ?? SPORT_ICONS.dumbbell}
      </span>
      <span className={styles.label}>{sport.label}</span>
    </button>
  );
}
