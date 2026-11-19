'use client';

import { useTheme } from 'next-themes';
import { Button } from 'stomme';
import { MoonIcon } from 'stomme/icons';

export function AppearanceToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  // The label stays the same on server and client: the resolved theme is only
  // known after hydration.
  return (
    <Button
      variant="soft"
      onClick={() => {
        setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
      }}
    >
      <MoonIcon /> Toggle appearance
    </Button>
  );
}
