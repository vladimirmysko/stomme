'use client';

import { useTheme } from 'next-themes';

import styles from './page.module.css';

export function AppearanceToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  // The label stays the same on server and client: the resolved theme is only
  // known after hydration.
  return (
    <button
      type="button"
      className={styles.button}
      onClick={() => {
        setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
      }}
    >
      Toggle appearance
    </button>
  );
}
