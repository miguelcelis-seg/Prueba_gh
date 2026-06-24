import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useWizard } from '@/context/WizardContext';
import { formatPrice } from '@/utils/formatters';
import styles from './SuccessScreen.module.css';

const SPORT_LABELS: Record<string, string> = {
  ciclismo:   'Ciclismo',
  running:    'Running',
  senderismo: 'Senderismo',
  gimnasio:   'Gimnasio',
};

const SPORTS_WITH_EQUIPMENT = ['ciclismo', 'senderismo'];

export function SuccessScreen() {
  const { state, dispatch } = useWizard();
  const navigate = useNavigate();

  const { quoteId, lead, estimatedPrice, sport, city } = state;

  const sportLabel = sport ? (SPORT_LABELS[sport] ?? sport) : '';
  const hasEquipment = sport ? SPORTS_WITH_EQUIPMENT.includes(sport) : false;

  function handleNewQuote() {
    dispatch({ type: 'RESET' });
    navigate('/');
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {/* ── Confirmación ── */}
        <div className={styles.successHeader}>
          <div className={styles.checkIcon} aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
            </svg>
          </div>
          <p className={styles.successText}>¡Pre-registro exitoso!</p>
        </div>

        {/* ── Quote ID (h1 mayor jerarquía visual) ── */}
        <h1 className={styles.quoteId} aria-label={`Número de cotización: ${quoteId}`}>
          {quoteId}
        </h1>

        <p className={styles.quoteNote}>Guarda este número como referencia de tu cotización</p>

        {/* ── Precio ── */}
        {estimatedPrice !== null && (
          <div className={styles.priceBox}>
            <span className={styles.priceLabel}>Tu tarifa mensual</span>
            <span className={styles.price}>{formatPrice(estimatedPrice!)}</span>
          </div>
        )}

        {/* ── Resumen de cotización ── */}
        <div className={styles.summary}>
          <h2 className={styles.summaryTitle}>Resumen de tu cotización</h2>
          <dl className={styles.summaryList}>
            {sportLabel && (
              <>
                <dt>Disciplina</dt>
                <dd>{sportLabel}</dd>
              </>
            )}
            {city && (
              <>
                <dt>Ciudad</dt>
                <dd>{city}</dd>
              </>
            )}
            {lead?.age && (
              <>
                <dt>Edad</dt>
                <dd>{lead.age} años</dd>
              </>
            )}
          </dl>
        </div>

        {/* ── Coberturas ── */}
        <div className={styles.coverages}>
          <h2 className={styles.coveragesTitle}>Coberturas incluidas</h2>
          <ul className={styles.coverageList}>
            <li className={styles.coverageItem}>
              <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.coverageCheck}>
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
              <span>Gastos médicos hasta $20'000.000 COP</span>
            </li>
            <li className={styles.coverageItem}>
              <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.coverageCheck}>
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
              <span>Asistencia de rescate especializado</span>
            </li>
            {hasEquipment && (
              <li className={styles.coverageItem}>
                <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.coverageCheck}>
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
                <span>Cobertura de equipo deportivo</span>
              </li>
            )}
          </ul>
        </div>

        {/* ── Contacto del asesor ── */}
        {lead && (
          <div className={styles.contactNote}>
            <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.contactIcon}>
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
            </svg>
            <p>
              Un asesor de Seguros Bolívar se comunicará contigo al correo{' '}
              <strong>{lead.email}</strong> y al celular{' '}
              <strong>{lead.phone}</strong> en las próximas{' '}
              <strong>24 horas hábiles</strong>.
            </p>
          </div>
        )}

        {/* ── Nueva cotización ── */}
        <button
          type="button"
          className={styles.newQuoteButton}
          onClick={handleNewQuote}
          aria-label="Volver al inicio e iniciar una nueva cotización"
        >
          ↺ Nueva cotización
        </button>
      </div>
    </div>
  );
}
