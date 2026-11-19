import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Code } from './code';

afterEach(cleanup);

describe('Code', () => {
  it('renders soft code in the Theme accent by default', () => {
    render(<Code data-testid="code">x</Code>);
    const code = screen.getByTestId('code');
    expect(code.tagName).toBe('CODE');
    expect(code.className).toBe('st-Code st-variant-soft');
    // An empty attribute: accent styles apply, the accent isn't remapped.
    expect(code.dataset.accentColor).toBe('');
  });

  it('maps size, variant and colour', () => {
    render(<Code data-testid="code" size="2" variant="outline" color="red" highContrast />);
    const code = screen.getByTestId('code');
    expect(code.className).toBe('st-Code st-variant-outline st-high-contrast st-r-size-2');
    expect(code.dataset.accentColor).toBe('red');
  });

  it('leaves ghost code without a colour to the surrounding text', () => {
    render(<Code data-testid="code" variant="ghost" />);
    expect(screen.getByTestId('code').hasAttribute('data-accent-color')).toBe(false);
  });
});
