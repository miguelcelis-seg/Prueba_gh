import styles from './ProgressIndicator.module.css';

interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

const STEP_LABELS: Record<number, string> = {
  1: 'Inicio',
  2: 'Simulador',
  3: 'Datos',
  4: 'Confirmación',
};

export function ProgressIndicator({ currentStep, totalSteps }: ProgressIndicatorProps) {
  const pct = Math.round((currentStep / totalSteps) * 100);

  return (
    <div
      className={styles.wrapper}
      aria-label={`Paso ${currentStep} de ${totalSteps}: ${STEP_LABELS[currentStep] ?? ''}`}
    >
      <div className={styles.textRow}>
        <span className={styles.stepText}>
          Paso {currentStep} de {totalSteps}
        </span>
        <span className={styles.stepLabel}>{STEP_LABELS[currentStep]}</span>
      </div>
      <div className={styles.track} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className={styles.fill} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
