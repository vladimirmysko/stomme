import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Link } from './link';

afterEach(cleanup);

describe('Link', () => {
  it('renders an accent link that underlines automatically', () => {
    render(<Link href="/docs">Docs</Link>);
    const link = screen.getByRole('link', { name: 'Docs' });
    expect(link.getAttribute('href')).toBe('/docs');
    expect(link.className).toBe('st-Text st-Link st-underline-auto');
    expect(link.dataset.accentColor).toBe('');
  });

  it('maps the Text props, underline and colour', () => {
    render(
      <Link href="#" size="2" weight="bold" underline="always" color="ruby" truncate>
        x
      </Link>,
    );
    const link = screen.getByRole('link');
    expect(link.className).toBe(
      'st-Text st-Link st-underline-always st-truncate st-r-size-2 st-r-weight-bold',
    );
    expect(link.dataset.accentColor).toBe('ruby');
  });

  it('composes with a router link through render', () => {
    function RouterLink(props: React.ComponentProps<'a'> & { to: string }) {
      const { to, ...rest } = props;
      return <a {...rest} href={to} data-router="" />;
    }
    render(<Link render={<RouterLink to="/home" />}>Home</Link>);
    const link = screen.getByRole('link', { name: 'Home' });
    expect(link.getAttribute('href')).toBe('/home');
    expect(link.hasAttribute('data-router')).toBe(true);
    expect(link.className).toBe('st-Text st-Link st-underline-auto');
  });
});
