import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { WizardLayout } from '@/components/WizardLayout/WizardLayout';
import { SportCard } from '@/components/SportCard/SportCard';
import { useWizard } from '@/context/WizardContext';
import { SPORTS_REGISTRY, CITIES } from '@/config/sports';
import { calculateEstimatedPremium } from '@/logic/pricingEngine';
import type { SportType } from '@/types';
import styles from './Simulator.module.css';

interface SimulatorErrors {
  age?: string;
  sport?: string;
  city?: string;
}

export function Simulator() {
  const { state, dispatch } = useWizard();
  const navigate = useNavigate();

  const [age, setAge] = useState<string>(state.age?.toString() ?? '');
  const [sport, setSport] = useState<SportType | null>(state.sport ?? null);
  const [city, setCity] = useState<string>(state.city ?? '');
  const [errors, setErrors] = useState<SimulatorErrors>({});

  function validateAge(value: string): string | undefined {
    if (!value) return 'La edad debe ser un número entero entre 18 y 70 años';
    const n = Number(value);
    if (!Number.isInteger(n) || n < 18 || n > 70)
      return 'La edad debe ser un número entero entre 18 y 70 años';
    return undefined;
  }

  function handleAgeBlur() {
    const err = validateAge(age);
    setErrors((e) => ({ ...e, age: err }));
  }

  function handleSportSelect(id: SportType) {
    setSport(id);
    setErrors((e) => ({ ...e, sport: undefined }));
  }

  function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();

    const newErrors: SimulatorErrors = {};
    const ageErr = validateAge(age);
    if (ageErr) newErrors.age = ageErr;
    if (!sport) newErrors.sport = 'Selecciona una disciplina deportiva';
    if (!city) newErrors.city = 'Selecciona tu ciudad';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const ageNum = Number(age);
    const price = calculateEstimatedPremium(ageNum, sport!);

    dispatch({ type: 'SET_AGE',   payload: ageNum });
    dispatch({ type: 'SET_SPORT', payload: sport! });
    dispatch({ type: 'SET_CITY',  payload: city });
    dispatch({ type: 'SET_PRICE', payload: price });

    navigate('/registro');
  }

  const sportsList = Object.values(SPORTS_REGISTRY);

  return (
    <WizardLayout currentStep={2}>
      <form onSubmit={handleSubmit} noValidate>
        <h2 className={styles.title}>Simula tu tarifa</h2>
        <p className={styles.subtitle}>Cuéntanos un poco sobre ti para personalizar tu precio</p>

        {/* ── Edad ── */}
        <div className={styles.fieldGroup}>
          <label htmlFor="age" className={styles.label}>
            Edad <span className={styles.required} aria-hidden="true">*</span>
          </label>
          <input
            id="age"
            type="number"
            value={age}
            min={18}
            max={70}
            inputMode="numeric"
            placeholder="Ingresa tu edad (18–70)"
            aria-label="Campo de edad en años, rango permitido 18 a 70"
            aria-describedby={errors.age ? 'age-error' : undefined}
            aria-invalid={errors.age ? true : undefined}
            className={`${styles.input} ${errors.age ? styles.inputError : ''}`}
            onChange={(e) => {
              setAge(e.target.value);
              if (errors.age) setErrors((er) => ({ ...er, age: undefined }));
            }}
            onBlur={handleAgeBlur}
          />
          {errors.age && (
            <span id="age-error" role="alert" className={styles.error}>
              {errors.age}
            </span>
          )}
        </div>

        {/* ── Disciplina ── */}
        <div className={styles.fieldGroup}>
          <span className={styles.label}>
            Disciplina deportiva <span className={styles.required} aria-hidden="true">*</span>
          </span>
          <div
            className={styles.sportsGrid}
            role="group"
            aria-label="Seleccionar disciplina deportiva"
          >
            {sportsList.map((s) => (
              <SportCard
                key={s.id}
                sport={s}
                isSelected={sport === s.id}
                onSelect={handleSportSelect}
              />
            ))}
          </div>
          {errors.sport && (
            <span role="alert" className={styles.error}>
              {errors.sport}
            </span>
          )}
        </div>

        {/* ── Ciudad ── */}
        <div className={styles.fieldGroup}>
          <label htmlFor="city" className={styles.label}>
            Ciudad <span className={styles.required} aria-hidden="true">*</span>
          </label>
          <select
            id="city"
            value={city}
            aria-label="Seleccionar ciudad donde practicas deporte"
            aria-describedby={errors.city ? 'city-error' : undefined}
            aria-invalid={errors.city ? true : undefined}
            className={`${styles.select} ${errors.city ? styles.inputError : ''}`}
            onChange={(e) => {
              setCity(e.target.value);
              setErrors((er) => ({ ...er, city: undefined }));
            }}
          >
            <option value="" disabled>Selecciona tu ciudad</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {errors.city && (
            <span id="city-error" role="alert" className={styles.error}>
              {errors.city}
            </span>
          )}
        </div>

        <button
          type="submit"
          className={styles.submitButton}
          aria-label="Calcular tarifa personalizada de seguro deportivo"
        >
          Ver mi tarifa personalizada
          <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.btnArrow}>
            <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
          </svg>
        </button>
      </form>
    </WizardLayout>
  );
}
