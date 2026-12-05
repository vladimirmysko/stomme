'use client';

import { useTheme } from 'next-themes';
import { IconButton } from '@vladimirmysko/stomme';
import { MoonIcon, SunIcon } from '@vladimirmysko/stomme/icons';

import styles from './docs.module.css';

export function AppearanceToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  // The resolved theme is only known after hydration, so both icons render on
  // the server and CSS shows the one for the class next-themes put on <html>.
  return (
    <IconButton
      variant="ghost"
      color="gray"
      aria-label="Toggle dark mode"
      onClick={() => {
        setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
      }}
    >
      <SunIcon className={styles.iconForDark} />
      <MoonIcon className={styles.iconForLight} />
    </IconButton>
  );
}
