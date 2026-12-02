import { cleanup, render, screen } from '@testing-library/react';
import * as React from 'react';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { addStyles } from '../../test/styles';
import { AspectRatio } from './aspect-ratio';

afterEach(cleanup);

describe('AspectRatio', () => {
  it('renders a div with no ratio of its own by default', () => {
    render(<AspectRatio data-testid="ratio" />);
    const element = screen.getByTestId('ratio');
    expect(element.tagName).toBe('DIV');
    expect(element.className).toBe('st-AspectRatio');
    expect(element.getAttribute('style')).toBeNull();
  });

  it('sets the ratio through a custom property at each breakpoint', () => {
    render(<AspectRatio data-testid="ratio" ratio={{ initial: 1, md: 16 / 9 }} />);
    const element = screen.getByTestId('ratio');
    expect(element.className).toBe('st-AspectRatio st-r-ratio md:st-r-ratio');
    expect(element.style.getPropertyValue('--st-ratio')).toBe('1');
    expect(element.style.getPropertyValue('--st-ratio-md')).toBe(String(16 / 9));
  });

  it.each([0, -1, Number.NaN, Number.POSITIVE_INFINITY])('ignores a ratio of %s', (ratio) => {
    render(<AspectRatio data-testid="ratio" ratio={ratio} />);
    expect(screen.getByTestId('ratio').className).toBe('st-AspectRatio');
  });

  it('keeps className and style, renders another element and forwards the ref', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <AspectRatio
        ref={ref}
        ratio={2}
        render={<figure />}
        data-testid="ratio"
        className="mine"
        style={{ opacity: 0.5 }}
      />,
    );
    const element = screen.getByTestId('ratio');
    expect(element.tagName).toBe('FIGURE');
    expect(ref.current).toBe(element);
    expect(element.className).toBe('st-AspectRatio st-r-ratio mine');
    expect(element.style.opacity).toBe('0.5');
    expect(element.style.getPropertyValue('--st-ratio')).toBe('2');
  });
});

describe('AspectRatio styles', () => {
  let removeStyles: () => void;
  beforeAll(() => {
    removeStyles = addStyles();
  });
  afterAll(() => {
    removeStyles();
  });

  it('is a full-width square by default', () => {
    render(
      <div className="stomme">
        <AspectRatio data-testid="ratio" />
      </div>,
    );
    const style = getComputedStyle(screen.getByTestId('ratio'));
    expect([style.width, style.minHeight, style.position]).toEqual(['100%', '0px', 'relative']);
    expect(style.getPropertyValue('aspect-ratio')).toBe('1 / 1');
  });

  it('takes the ratio at the current breakpoint', () => {
    // jsdom's window is 1024px wide, so `md` applies.
    render(
      <div className="stomme">
        <AspectRatio data-testid="ratio" ratio={{ initial: 1, md: 2, lg: 3 }} />
      </div>,
    );
    expect(getComputedStyle(screen.getByTestId('ratio')).getPropertyValue('aspect-ratio')).toBe(
      '2 / 1',
    );
  });
});
