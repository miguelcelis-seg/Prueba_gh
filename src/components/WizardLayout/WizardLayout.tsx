import React from 'react';
import { ProgressIndicator } from '@/components/ProgressIndicator/ProgressIndicator';
import styles from './WizardLayout.module.css';

interface WizardLayoutProps {
  children: React.ReactNode;
  currentStep: 1 | 2 | 3 | 4;
}

export function WizardLayout({ children, currentStep }: WizardLayoutProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <ProgressIndicator currentStep={currentStep} totalSteps={4} />
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
}
