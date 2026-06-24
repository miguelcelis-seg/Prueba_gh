import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BenefitCard } from '@/components/BenefitCard/BenefitCard';
import styles from './LandingPage.module.css';

// ── Íconos de beneficios ─────────────────────────────────────────────────────
const MedicalIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17l7.59-7.59L21 8l-9 9z"/>
  </svg>
);

const RescueIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
  </svg>
);

const EquipmentIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M21 6.5l-4-4-9.5 9.5-2.5 5 5-2.5L21 6.5zm-16 10l1.5-3 1.5 1.5-3 1.5zM19.5 8L17 5.5l1.5-1.5L21 6.5 19.5 8z"/>
  </svg>
);

const BENEFITS = [
  {
    id: 'medicos',
    icon: <MedicalIcon />,
    title: 'Gastos Médicos hasta $20M COP',
    description:
      'Cobertura integral de urgencias, cirugías, hospitalización y traslados médicos ocasionados por accidentes en tu práctica deportiva.',
  },
  {
    id: 'rescate',
    icon: <RescueIcon />,
    title: 'Asistencia de Rescate Especializado',
    description:
      'Rescate especializado en montañas, trochas y zonas de difícil acceso. Servicio de emergencia disponible las 24 horas.',
  },
  {
    id: 'equipo',
    icon: <EquipmentIcon />,
    title: 'Amparo de Equipo (opcional)',
    description:
      'Cobertura para robo calificado o daños a tu equipamiento principal: bicicleta, ciclocomputador, kit de running y más.',
  },
];

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      {/* ── Navbar ── */}
      <header className={styles.nav}>
        <div className={`container ${styles.navInner}`}>
          <div className={styles.brand}>
            <img
              src="/logo-bolivar.svg"
              alt="Seguros Bolívar - Logo institucional"
              className={styles.logo}
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
            <span className={styles.brandName}>Seguros Bolívar</span>
          </div>
          <div className={styles.badges}>
            <span className={styles.badge}>Tienda Digital</span>
            <span className={`${styles.badge} ${styles.badgeAccent}`}>Microseguro Exclusivo</span>
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className={styles.hero} aria-label="Presentación del producto Aventura Segura">
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroTag}>
            <span>🏅 Nuevo producto digital</span>
          </div>
          <h1 className={styles.heroTitle}>
            Aventura <span className={styles.heroTitleAccent}>Segura</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Hasta{' '}
            <strong className={styles.heroCoverage}>$20'000.000 COP</strong>{' '}
            en amparo médico para tu deporte favorito.
            Por el valor de un café al mes, sin cláusulas de permanencia.
          </p>
          <div className={styles.heroCta}>
            <button
              type="button"
              className={styles.ctaButton}
              onClick={() => navigate('/simulador')}
              aria-label="Cotizar seguro deportivo en 1 minuto"
            >
              Cotizar en 1 minuto
              <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.ctaArrow}>
                <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
              </svg>
            </button>
            <p className={styles.ctaNote}>Sin registro previo · 100% digital · En menos de 60 segundos</p>
          </div>
        </div>
        <div className={styles.heroDecor} aria-hidden="true" />
      </section>

      {/* ── Mosaico de beneficios ── */}
      <section className={styles.benefits} aria-label="Beneficios del microseguro Aventura Segura">
        <div className="container">
          <header className={styles.benefitsHeader}>
            <h2 className={styles.benefitsTitle}>¿Qué cubre tu póliza?</h2>
            <p className={styles.benefitsSubtitle}>
              Diseñado para ciclistas, corredores, senderistas y amantes del gym
            </p>
          </header>
          <div className={styles.benefitsGrid}>
            {BENEFITS.map((b) => (
              <BenefitCard key={b.id} icon={b.icon} title={b.title} description={b.description} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Disciplinas ── */}
      <section className={styles.sports} aria-label="Disciplinas deportivas cubiertas">
        <div className="container">
          <h2 className={styles.sportsTitle}>Para tu disciplina</h2>
          <div className={styles.sportsGrid}>
            {[
              { emoji: '🚴', label: 'Ciclismo', sub: 'Ruta y MTB' },
              { emoji: '🏃', label: 'Running', sub: 'Asfalto y Trail' },
              { emoji: '🏔️', label: 'Senderismo', sub: 'Trekking' },
              { emoji: '🏋️', label: 'Gimnasio', sub: 'Fitness y Crossfit' },
            ].map((s) => (
              <div key={s.label} className={styles.sportItem}>
                <span className={styles.sportEmoji} aria-hidden="true">{s.emoji}</span>
                <span className={styles.sportLabel}>{s.label}</span>
                <span className={styles.sportSub}>{s.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA final ── */}
      <section className={styles.ctaSection} aria-label="Llamada a la acción final">
        <div className="container">
          <div className={styles.ctaCard}>
            <h2 className={styles.ctaCardTitle}>¿Listo para tu aventura?</h2>
            <p className={styles.ctaCardText}>
              Calcula tu tarifa en segundos. Desde{' '}
              <strong>$8.000 COP/mes.</strong>
            </p>
            <button
              type="button"
              className={styles.ctaButton}
              onClick={() => navigate('/simulador')}
              aria-label="Iniciar cotización de seguro deportivo"
            >
              Cotizar en 1 minuto
            </button>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className={styles.footer}>
        <div className="container">
          <p className={styles.footerText}>
            © {new Date().getFullYear()} Seguros Bolívar S.A. — Producto en validación de mercado.
            Vigilado por la Superintendencia Financiera de Colombia.
          </p>
        </div>
      </footer>
    </div>
  );
}
