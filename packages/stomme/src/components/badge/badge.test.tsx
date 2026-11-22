import { cleanup, render, screen } from '@testing-library/react';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { addStyles, margins } from '../../test/styles';
import { Badge } from './badge';

afterEach(cleanup);

describe('Badge', () => {
  it('renders a small soft span in the Theme accent by default', () => {
    render(<Badge data-testid="badge">New</Badge>);
    const badge = screen.getByTestId('badge');
    expect(badge.tagName).toBe('SPAN');
    expect(badge.className).toBe('st-Badge st-variant-soft st-r-size-1');
    expect(badge.hasAttribute('data-accent-color')).toBe(false);
    expect(badge.hasAttribute('data-radius')).toBe(false);
  });

  it('maps size, variant, colour, contrast, radius and margins', () => {
    render(
      <Badge
        data-testid="badge"
        size={{ initial: '1', md: '3' }}
        variant="surface"
        color="crimson"
        highContrast
        radius="full"
        ml="2"
        className="mine"
      />,
    );
    const badge = screen.getByTestId('badge');
    expect(badge.className).toBe(
      'st-Badge st-variant-surface st-high-contrast st-r-size-1 md:st-r-size-3 st-r-ml-2 mine',
    );
    expect(badge.dataset.accentColor).toBe('crimson');
    expect(badge.dataset.radius).toBe('full');
  });

  it('renders as another element through render', () => {
    render(
      <Badge render={<a href="/inbox" />} variant="solid">
        3 new
      </Badge>,
    );
    const link = screen.getByRole('link', { name: '3 new' });
    expect(link.className).toBe('st-Badge st-variant-solid st-r-size-1');
  });
});

describe('Badge styles', () => {
  let removeStyles: () => void;
  beforeAll(() => {
    removeStyles = addStyles();
  });
  afterAll(() => {
    removeStyles();
  });

  it.each([
    ['1', '12px', '2px 6px', '6px'],
    ['2', '12px', '4px 8px', '6px'],
    ['3', '14px', '4px 10px', '8px'],
  ] as const)('size %s sets the font, padding and gap', (size, fontSize, padding, gap) => {
    render(
      <div className="stomme">
        <Badge data-testid="badge" size={size} />
      </div>,
    );
    const style = getComputedStyle(screen.getByTestId('badge'));
    expect(style.fontSize).toBe(fontSize);
    expect(style.padding).toBe(padding);
    expect(style.gap).toBe(gap);
  });

  it('starts a link from no browser styles and keeps its margins', () => {
    render(
      <div className="stomme">
        <Badge data-testid="badge" render={<a href="/" />} mt="2" />
      </div>,
    );
    const badge = screen.getByTestId('badge');
    expect(getComputedStyle(badge).display).toBe('inline-flex');
    expect(getComputedStyle(badge).textDecorationLine).toBe('none');
    expect(margins(badge)).toBe('8px 0px 0px 0px');
  });
});
