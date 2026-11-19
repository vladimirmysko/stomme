import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import { Theme } from 'stomme';
import 'stomme/styles.css';

import './global.css';

export const metadata: Metadata = {
  title: 'Stomme',
  description: 'A themeable design system built on Base UI and Radix Colors.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // next-themes writes the `light`/`dark` class on <html> before hydration.
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" disableTransitionOnChange>
          <Theme accentColor="indigo">{children}</Theme>
        </ThemeProvider>
      </body>
    </html>
  );
}
