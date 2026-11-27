import { cleanup, render, screen } from '@testing-library/react';
import * as React from 'react';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { addStyles, margins } from '../../test/styles';
import { Separator } from './separator';

afterEach(cleanup);

describe('Separator', () => {
  it('renders a short, gray, decorative horizontal span by default', () => {
    render(<Separator data-testid="separator" />);
    const separator = screen.getByTestId('separator');
    expect(separator.tagName).toBe('SPAN');
    expect(separator.className).toBe('st-Separator st-r-orientation-horizontal st-r-size-1');
    expect(separator.dataset.accentColor).toBe('gray');
    expect(separator.getAttribute('role')).toBe('none');
    expect(separator.hasAttribute('aria-orientation')).toBe(false);
    expect(separator.dataset.orientation).toBe('horizontal');
    expect(screen.queryByRole('separator')).toBeNull();
  });

  it('is a separator to assistive technology when not decorative', () => {
    render(<Separator decorative={false} orientation="vertical" />);
    const separator = screen.getByRole('separator');
    expect(separator.getAttribute('aria-orientation')).toBe('vertical');
    expect(separator.dataset.orientation).toBe('vertical');
  });

  it('takes the orientation at the smallest width for aria-orientation', () => {
    render(
      <Separator decorative={false} orientation={{ initial: 'vertical', md: 'horizontal' }} />,
    );
    const separator = screen.getByRole('separator');
    expect(separator.getAttribute('aria-orientation')).toBe('vertical');
    expect(separator.className).toBe(
      'st-Separator st-r-orientation-vertical md:st-r-orientation-horizontal st-r-size-1',
    );
  });

  it('maps size, colour and margins, and keeps className and style', () => {
    render(
      <Separator
        data-testid="separator"
        size={{ initial: '2', md: '4' }}
        color="crimson"
        my="3"
        className="mine"
        style={{ opacity: 0.5 }}
      />,
    );
    const separator = screen.getByTestId('separator');
    expect(separator.className).toBe(
      'st-Separator st-r-orientation-horizontal st-r-size-2 md:st-r-size-4 st-r-my-3 mine',
    );
    expect(separator.dataset.accentColor).toBe('crimson');
    expect(separator.style.opacity).toBe('0.5');
  });

  it('calls className and style functions with the orientation', () => {
    render(
      <Separator
        data-testid="separator"
        orientation="vertical"
        className={(state) => `is-${state.orientation}`}
        style={(state) => ({ order: state.orientation === 'vertical' ? 1 : 0 })}
      />,
    );
    const separator = screen.getByTestId('separator');
    expect(separator.className).toBe(
      'st-Separator st-r-orientation-vertical st-r-size-1 is-vertical',
    );
    expect(separator.style.order).toBe('1');
  });

  it('renders as another element through render and forwards the ref', () => {
    const ref = React.createRef<HTMLElement>();
    render(<Separator ref={ref} render={<hr />} decorative={false} />);
    const separator = screen.getByRole('separator');
    expect(separator.tagName).toBe('HR');
    expect(ref.current).toBe(separator);
    expect(separator.className).toBe('st-Separator st-r-orientation-horizontal st-r-size-1');
  });
});

describe('Separator styles', () => {
  let removeStyles: () => void;
  beforeAll(() => {
    removeStyles = addStyles();
  });
  afterAll(() => {
    removeStyles();
  });

  it.each([
    ['1', '16px'],
    ['2', '32px'],
    ['3', '64px'],
    ['4', '100%'],
  ] as const)('size %s sets the length', (size, length) => {
    render(
      <div className="stomme">
        <Separator data-testid="horizontal" size={size} />
        <Separator data-testid="vertical" size={size} orientation="vertical" />
      </div>,
    );
    const horizontal = getComputedStyle(screen.getByTestId('horizontal'));
    expect([horizontal.width, horizontal.height]).toEqual([length, '1px']);
    const vertical = getComputedStyle(screen.getByTestId('vertical'));
    expect([vertical.width, vertical.height]).toEqual(['1px', length]);
  });

  it('is a block with margins', () => {
    render(
      <div className="stomme">
        <Separator data-testid="separator" my="3" />
      </div>,
    );
    const separator = screen.getByTestId('separator');
    expect(getComputedStyle(separator).display).toBe('block');
    expect(margins(separator)).toBe('12px 0px 12px 0px');
  });

  it('follows the orientation at each breakpoint', () => {
    // jsdom's window is 1024px wide, so `md` applies.
    render(
      <div className="stomme">
        <Separator
          data-testid="separator"
          orientation={{ initial: 'horizontal', md: 'vertical' }}
          size="2"
        />
      </div>,
    );
    const style = getComputedStyle(screen.getByTestId('separator'));
    expect([style.width, style.height]).toEqual(['1px', '32px']);
  });
});
