import { cleanup, render, screen } from '@testing-library/react';
import * as React from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { Text } from './text';

afterEach(cleanup);

describe('Text', () => {
  it('renders a span with the typography utilities', () => {
    render(
      <Text
        data-testid="text"
        size={{ initial: '2', md: '4' }}
        weight="medium"
        align="center"
        trim="both"
        wrap="balance"
        mt="2"
      >
        Hello
      </Text>,
    );
    const text = screen.getByTestId('text');
    expect(text.tagName).toBe('SPAN');
    expect(text.className).toBe(
      'st-Text st-r-size-2 md:st-r-size-4 st-r-weight-medium st-r-ta-center st-r-lt-both st-r-tw-balance st-r-mt-2',
    );
  });

  it('sets the accent colour and the flags', () => {
    render(<Text data-testid="text" color="crimson" highContrast truncate />);
    const text = screen.getByTestId('text');
    expect(text.dataset.accentColor).toBe('crimson');
    expect(text.className).toBe('st-Text st-high-contrast st-truncate');
  });

  it('inherits the colour when it has none', () => {
    render(<Text data-testid="text" />);
    expect(screen.getByTestId('text').hasAttribute('data-accent-color')).toBe(false);
  });

  it('renders another element through the render prop', () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(<Text ref={ref} render={<p className="own" />} size="3" />);
    expect(ref.current?.tagName).toBe('P');
    expect(ref.current?.className).toBe('st-Text st-r-size-3 own');
  });
});
