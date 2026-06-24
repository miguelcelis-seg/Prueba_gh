import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { WizardLayout } from '@/components/WizardLayout/WizardLayout';
import { FormField } from '@/components/FormField/FormField';
import { useWizard } from '@/context/WizardContext';
import { validateField } from '@/logic/validator';
import { formatPrice } from '@/utils/formatters';
import { generateQuoteId } from '@/utils/formatters';
import type { Lead } from '@/types';
import styles from './LeadForm.module.css';

interface LeadErrors {
  name?: string;
  email?: string;
  phone?: string;
}

export function LeadForm() {
  const { state, dispatch } = useWizard();
  const navigate = useNavigate();

  const [name, setName]   = useState(state.lead?.name ?? '');
  const [email, setEmail] = useState(state.lead?.email ?? '');
  const [phone, setPhone] = useState(state.lead?.phone ?? '');
  const [errors, setErrors] = useState<LeadErrors>({});

  const price = state.estimatedPrice;
  const sport = state.sport;
  const city  = state.city;
  const age   = state.age;

  // Mensajes UI más amigables que los del Validator
  function validateNameUI(v: string): string | undefined {
    if (!v.trim() || v.trim().length < 3) return 'El nombre debe tener al menos 3 caracteres';
    if (v.length > 100) return 'El nombre no puede superar 100 caracteres';
    return undefined;
  }

  function validateEmailUI(v: string): string | undefined {
    if (!v.trim()) return 'Ingresa un correo electrónico válido (ejemplo: nombre@dominio.com)';
    const at = v.indexOf('@');
    const local = v.substring(0, at);
    const domain = v.substring(at + 1);
    if (at === -1 || v.split('@').length !== 2 || !local || !domain.includes('.'))
      return 'Ingresa un correo electrónico válido (ejemplo: nombre@dominio.com)';
    return undefined;
  }

  function validatePhoneUI(v: string): string | undefined {
    if (!v.trim()) return 'El celular debe tener 10 dígitos y comenzar por 3 (ejemplo: 3001234567)';
    if (!/^3[0-9]{9}$/.test(v))
      return 'El celular debe tener 10 dígitos y comenzar por 3 (ejemplo: 3001234567)';
    return undefined;
  }

  function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();

    const newErrors: LeadErrors = {
      name:  validateNameUI(name),
      email: validateEmailUI(email),
      phone: validatePhoneUI(phone),
    };

    // Mostrar todos los errores simultáneamente
    const hasErrors = Object.values(newErrors).some(Boolean);
    if (hasErrors) {
      setErrors(newErrors);
      return;
    }

    const lead: Lead = {
      name:           name.trim(),
      email:          email.trim(),
      phone:          phone.trim(),
      age:            age!,
      sport:          sport!,
      city:           city!,
      estimatedPrice: price!,
      coverage:       "$20'000.000 COP",
      interested:     true,
    };

    const quoteId = generateQuoteId();

    dispatch({ type: 'SET_LEAD',  payload: lead });
    dispatch({ type: 'SET_QUOTE', payload: quoteId });

    navigate('/confirmacion');
  }

  // Validación on-blur individual
  const handleNameBlur  = () => setErrors((e) => ({ ...e, name:  validateNameUI(name) }));
  const handleEmailBlur = () => setErrors((e) => ({ ...e, email: validateEmailUI(email) }));
  const handlePhoneBlur = () => setErrors((e) => ({ ...e, phone: validatePhoneUI(phone) }));

  return (
    <WizardLayout currentStep={3}>
      {/* ── Tarifa revelada ── */}
      {price !== null && (
        <div className={styles.priceBox} aria-live="polite" aria-atomic="true">
          <p className={styles.priceLabel}>Tu tarifa estimada mensual</p>
          <p className={styles.price}>{formatPrice(price)}</p>
          <div className={styles.priceMeta}>
            {sport && <span className={styles.tag}>{sport.charAt(0).toUpperCase() + sport.slice(1)}</span>}
            {city  && <span className={styles.tag}>{city}</span>}
            {age   && <span className={styles.tag}>{age} años</span>}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate aria-label="Formulario de pre-registro de seguro deportivo">
        <h2 className={styles.title}>Completa tu pre-registro</h2>
        <p className={styles.subtitle}>
          Un asesor de Seguros Bolívar se comunicará contigo para finalizar la contratación.
        </p>

        <div className={styles.fields}>
          <FormField
            id="lead-name"
            label="Nombre Completo"
            type="text"
            value={name}
            error={errors.name}
            ariaLabel="Nombre completo del deportista"
            placeholder="Ej: Juan Camilo Pérez"
            maxLength={100}
            onChange={setName}
            onBlur={handleNameBlur}
          />
          <FormField
            id="lead-email"
            label="Correo Electrónico"
            type="email"
            value={email}
            error={errors.email}
            ariaLabel="Correo electrónico de contacto"
            placeholder="nombre@correo.com"
            maxLength={100}
            onChange={setEmail}
            onBlur={handleEmailBlur}
          />
          <FormField
            id="lead-phone"
            label="Número de Celular"
            type="tel"
            value={phone}
            error={errors.phone}
            ariaLabel="Número de celular colombiano de 10 dígitos"
            placeholder="3001234567"
            maxLength={10}
            inputMode="numeric"
            onChange={setPhone}
            onBlur={handlePhoneBlur}
          />
        </div>

        <div className={styles.coverageNote}>
          <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.coverageIcon}>
            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/>
          </svg>
          <p>
            Cobertura incluida: <strong>Gastos médicos $20'000.000 COP</strong> + Asistencia de rescate
          </p>
        </div>

        <button
          type="submit"
          className={styles.submitButton}
          aria-label="Confirmar interés y enviar pre-registro de seguro deportivo"
        >
          Confirmar mi interés (Pre-Registro Seguro)
        </button>

        <button
          type="button"
          className={styles.backButton}
          onClick={() => navigate('/simulador')}
          aria-label="Volver al simulador de cotización"
        >
          ← Modificar datos
        </button>
      </form>
    </WizardLayout>
  );
}
