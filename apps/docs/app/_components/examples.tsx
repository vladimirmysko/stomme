import { Text } from '@vladimirmysko/stomme';

import styles from './examples.module.css';

export { styles as exampleStyles };

/** A placeholder block, to show where layout puts things. */
export function Tile({ children }: { children: React.ReactNode }) {
  return <div className={styles.tile}>{children}</div>;
}

/** A dashed frame, to show the edges of the box an example sits in. */
export function Outline({ children }: { children: React.ReactNode }) {
  return <div className={styles.outline}>{children}</div>;
}

/** A small gray label beside or above part of an example. */
export function Label({ children }: { children: React.ReactNode }) {
  return (
    <Text size="1" color="gray">
      {children}
    </Text>
  );
}

const steps = Array.from({ length: 12 }, (_, i) => i + 1);

/** Step numbers 1 to 12 above a set of `<Scale>` rows. */
export function ScaleSteps() {
  return (
    <div className={styles.steps}>
      <span className={styles.label} />
      {steps.map((step) => (
        <span key={step} className={styles.stepNumber}>
          {step}
        </span>
      ))}
    </div>
  );
}

/** The twelve steps of the nearest Theme's accent scale. */
export function Scale({ label, alpha = false }: { label: string; alpha?: boolean }) {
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
