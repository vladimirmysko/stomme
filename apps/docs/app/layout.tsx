import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import { Theme } from '@vladimirmysko/stomme';
import '@vladimirmysko/stomme/styles.css';

import styles from './_components/docs.module.css';
import { Sidebar } from './_components/sidebar';
import './global.css';

export const metadata: Metadata = {
  title: { default: 'Stomme', template: '%s · Stomme' },
  description: 'A themeable design system built on Base UI and Radix Colors.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // next-themes writes the `light`/`dark` class on <html> before hydration.
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" disableTransitionOnChange>
          <Theme accentColor="blue">
            <div className={styles.shell}>
              <Sidebar />
              <main>{children}</main>
            </div>
          </Theme>
        </ThemeProvider>
      </body>
    </html>
  );
}
