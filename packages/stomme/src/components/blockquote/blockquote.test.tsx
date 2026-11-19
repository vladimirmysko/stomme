import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Blockquote } from './blockquote';

afterEach(cleanup);

describe('Blockquote', () => {
  it('renders a blockquote that is also a Text', () => {
    render(
      <Blockquote data-testid="quote" size="4" weight="light" color="amber" cite="https://x.test">
        Words
      </Blockquote>,
    );
    const quote = screen.getByTestId('quote');
    expect(quote.tagName).toBe('BLOCKQUOTE');
    expect(quote.className).toBe('st-Text st-Blockquote st-r-size-4 st-r-weight-light');
    expect(quote.dataset.accentColor).toBe('amber');
    expect(quote.getAttribute('cite')).toBe('https://x.test');
  });
});
