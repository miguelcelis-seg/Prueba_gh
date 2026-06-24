import React from 'react';
import styles from './FormField.module.css';

interface FormFieldProps {
  id: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'number';
  value: string;
  error?: string;
  ariaLabel: string;
  placeholder?: string;
  maxLength?: number;
  min?: number | string;
  max?: number | string;
  inputMode?: 'numeric' | 'text' | 'email' | 'tel' | 'decimal';
  onChange: (value: string) => void;
  onBlur?: () => void;
}

export function FormField({
  id,
  label,
  type,
  value,
  error,
  ariaLabel,
  placeholder,
  maxLength,
  min,
  max,
  inputMode,
  onChange,
  onBlur,
}: FormFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        maxLength={maxLength}
        min={min}
        max={max}
        inputMode={inputMode}
        aria-label={ariaLabel}
        aria-describedby={error ? errorId : undefined}
        aria-invalid={error ? true : undefined}
        className={`${styles.input} ${error ? styles.inputError : ''}`}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
      />
      {error && (
        <span id={errorId} role="alert" className={styles.error}>
          {error}
        </span>
      )}
    </div>
  );
}
