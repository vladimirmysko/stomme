import { cleanup, render, screen } from '@testing-library/react';
import * as React from 'react';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { addStyles, margins } from '../../test/styles';
import { Box } from '../box/box';
import { Inset, type InsetProps } from './inset';

afterEach(cleanup);

describe('Inset', () => {
  it('renders a div with no utility classes by default', () => {
    render(<Inset data-testid="inset" />);
    const element = screen.getByTestId('inset');
    expect(element.tagName).toBe('DIV');
    expect(element.className).toBe('st-Inset');
  });

  it('sets side, clip, padding and margin classes at each breakpoint', () => {
    render(
      <Inset
        data-testid="inset"
        side={{ initial: 'top', md: 'all' }}
        clip="padding-box"
        pb="current"
        mt="2"
      />,
    );
    expect(screen.getByTestId('inset').className).toBe(
      'st-Inset st-r-side-top md:st-r-side-all st-r-clip-padding-box st-r-pb-current st-r-mt-2',
    );
  });

  it('keeps className and style, renders another element and forwards the ref', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <Inset
        ref={ref}
        render={<figure />}
        data-testid="inset"
        className="mine"
        style={{ opacity: 0.5 }}
      />,
    );
    const element = screen.getByTestId('inset');
    expect(element.tagName).toBe('FIGURE');
    expect(ref.current).toBe(element);
    expect(element.className).toBe('st-Inset mine');
    expect(element.style.opacity).toBe('0.5');
  });
});

describe('Inset styles', () => {
  let removeStyles: () => void;
  beforeAll(() => {
    removeStyles = addStyles();
  });
  afterAll(() => {
    removeStyles();
  });

  /** A container with 10px, 20px, 30px and 40px of padding inside a 2px border. */
  const container = {
    '--inset-padding-top': '10px',
    '--inset-padding-right': '20px',
    '--inset-padding-bottom': '30px',
    '--inset-padding-left': '40px',
    '--inset-border-width': '2px',
    '--inset-border-radius': '12px',
  } as React.CSSProperties;

  function renderInset(props: InsetProps = {}, children?: React.ReactNode) {
    render(
      <div className="stomme" style={container}>
        <Inset data-testid="inset" {...props}>
          {children}
        </Inset>
      </div>,
    );
    return screen.getByTestId('inset');
  }

  function radii(element: Element): string {
    const style = getComputedStyle(element);
    return [
      style.borderTopLeftRadius,
      style.borderTopRightRadius,
      style.borderBottomRightRadius,
      style.borderBottomLeftRadius,
    ].join(' ');
  }

  it('bleeds over every edge and takes the corners inside the border by default', () => {
    const element = renderInset();
    expect(margins(element)).toBe('-10px -20px -30px -40px');
    expect(radii(element)).toBe('10px 10px 10px 10px');
    expect(getComputedStyle(element).overflow).toBe('hidden');
  });

  it.each([
    ['all', '-10px -20px -30px -40px', '10px 10px 10px 10px'],
    ['x', '0px -20px 0px -40px', '0px 0px 0px 0px'],
    ['y', '-10px 0px -30px 0px', '0px 0px 0px 0px'],
    ['top', '-10px -20px 0px -40px', '10px 10px 0px 0px'],
    ['bottom', '0px -20px -30px -40px', '0px 0px 10px 10px'],
    ['left', '-10px 0px -30px -40px', '10px 0px 0px 10px'],
    ['right', '-10px -20px -30px 0px', '0px 10px 10px 0px'],
  ] as const)('side="%s" bleeds over its edges', (side, expectedMargins, expectedRadii) => {
    const element = renderInset({ side });
    expect(margins(element)).toBe(expectedMargins);
    expect(radii(element)).toBe(expectedRadii);
  });

  it('runs under the border with clip="padding-box"', () => {
    const element = renderInset({ side: 'top', clip: 'padding-box' });
    expect(margins(element)).toBe('-12px -22px 0px -42px');
    expect(radii(element)).toBe('12px 12px 0px 0px');
  });

  it('takes the side at the current breakpoint, from the default below it', () => {
    // jsdom's window is 1024px wide, so `md` applies and `lg` doesn't.
    expect(margins(renderInset({ side: { md: 'top', lg: 'x' } }))).toBe('-10px -20px 0px -40px');
    cleanup();
    expect(margins(renderInset({ side: { initial: 'x', sm: 'all' } }))).toBe(
      '-10px -20px -30px -40px',
    );
  });

  it('gives the padding back with "current" and removes it with "0"', () => {
    const style = getComputedStyle(
      renderInset({ side: 'top', clip: 'padding-box', p: 'current', pt: '0' }),
    );
    expect([style.paddingTop, style.paddingRight, style.paddingBottom, style.paddingLeft]).toEqual([
      '0px',
      '22px',
      '32px',
      '42px',
    ]);
  });

  it('adds margin props to the bleed', () => {
    expect(margins(renderInset({ side: 'top', mt: '5px', mb: '6px' }))).toBe(
      '-5px -20px 6px -40px',
    );
  });

  it("doesn't pass the bleed to its children or margins from its ancestors", () => {
    render(
      <div className="stomme" style={container}>
        <Box mt="7px">
          <Inset data-testid="inset" side="top">
            <Box data-testid="child" mt="3px" />
            <div data-testid="plain" />
          </Inset>
        </Box>
      </div>,
    );
    expect(margins(screen.getByTestId('inset'))).toBe('-10px -20px 0px -40px');
    expect(margins(screen.getByTestId('child'))).toBe('3px 0px 0px 0px');
    expect(margins(screen.getByTestId('plain'))).toBe('0px 0px 0px 0px');
  });

  it('is zero outside a container', () => {
    render(
      <div className="stomme">
        <Inset data-testid="inset" />
      </div>,
    );
    const element = screen.getByTestId('inset');
    expect(margins(element)).toBe('0px 0px 0px 0px');
    expect(radii(element)).toBe('0px 0px 0px 0px');
  });
});
