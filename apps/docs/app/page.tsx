import { accentColors, grayColors, Theme } from 'stomme';

import { AppearanceToggle } from './appearance-toggle';
import styles from './page.module.css';

const steps = Array.from({ length: 12 }, (_, i) => i + 1);

function Scale({ label, alpha = false }: { label: string; alpha?: boolean }) {
  return (
    <div className={styles.row}>
      <span className={styles.label}>{label}</span>
      {steps.map((step) => (
        <span
          key={step}
          className={styles.swatch}
          style={{ background: `var(--accent-${alpha ? 'a' : ''}${step})` }}
          title={`--accent-${alpha ? 'a' : ''}${step}`}
        />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Stomme</h1>
          <p className={styles.lead}>
            Tokens check: every accent scale through <code>&lt;Theme accentColor&gt;</code>, each
            with its natural gray.
          </p>
        </div>
        <AppearanceToggle />
      </header>

      <section className={styles.section}>
        <h2 className={styles.heading}>Accent colours</h2>
        <div className={styles.steps}>
          <span className={styles.label} />
          {steps.map((step) => (
            <span key={step} className={styles.stepNumber}>
              {step}
            </span>
          ))}
        </div>
        {accentColors.map((color) => (
          <Theme key={color} accentColor={color}>
            <Scale label={color} />
          </Theme>
        ))}
      </section>

      <section className={styles.section}>
        <h2 className={styles.heading}>Gray colours</h2>
        {grayColors.map((gray) => (
          <Theme key={gray} accentColor="gray" grayColor={gray}>
            <Scale label={gray} />
            <Scale label={`${gray} alpha`} alpha />
          </Theme>
        ))}
      </section>

      <section className={styles.section}>
        <h2 className={styles.heading}>Nested themes</h2>
        <div className={styles.cards}>
          <Theme appearance="dark" accentColor="crimson" className={styles.card}>
            <strong>Always dark</strong>
            <span className={styles.solid}>crimson 9</span>
            <Theme appearance="light" accentColor="jade" radius="full" className={styles.card}>
              <strong>Light inside dark</strong>
              <span className={styles.solid}>jade 9, full radius</span>
            </Theme>
          </Theme>
          <Theme appearance="light" accentColor="amber" scaling="110%" className={styles.card}>
            <strong>Always light, 110%</strong>
            <span className={styles.solid}>amber 9 with contrast text</span>
          </Theme>
        </div>
      </section>
    </main>
  );
}
