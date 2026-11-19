import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Kbd } from './kbd';

afterEach(cleanup);

describe('Kbd', () => {
  it('renders a classic key by default', () => {
    render(<Kbd data-testid="kbd">⌘K</Kbd>);
    const kbd = screen.getByTestId('kbd');
    expect(kbd.tagName).toBe('KBD');
    expect(kbd.className).toBe('st-Kbd st-variant-classic');
  });

  it('maps size, variant and margin', () => {
    render(<Kbd data-testid="kbd" size={{ initial: '1', sm: '3' }} variant="soft" mx="1" />);
    expect(screen.getByTestId('kbd').className).toBe(
      'st-Kbd st-variant-soft st-r-size-1 sm:st-r-size-3 st-r-mx-1',
    );
  });
});
