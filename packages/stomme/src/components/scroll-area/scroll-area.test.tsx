import { cleanup, render, screen } from '@testing-library/react';
import * as React from 'react';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { addStyles, margins } from '../../test/styles';
import { ScrollArea } from '.';

afterEach(cleanup);

/** The scrollbars, in order (horizontal, then vertical). */
function scrollbars(): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>('.st-ScrollAreaScrollbar'));
}

describe('ScrollArea', () => {
  it('puts the children in the viewport, and the root props on the root', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <ScrollArea ref={ref} aria-label="Changelog" className="mine" style={{ height: 180 }} mt="3">
        <p>Text</p>
      </ScrollArea>,
    );
    const viewport = screen.getByLabelText('Changelog');
    expect(ref.current).toBe(viewport);
    expect(viewport.className).toBe('st-ScrollAreaViewport st-scrollbars-both');
    const content = screen.getByText('Text').parentElement;
    expect(content?.className).toBe('st-ScrollAreaContent');
    expect(content?.parentElement).toBe(viewport);
    const root = viewport.parentElement;
    expect(root?.className).toBe('st-ScrollAreaRoot st-r-mt-3 mine');
    expect(root?.style.height).toBe('180px');
    expect(viewport.nextElementSibling?.className).toBe('st-ScrollAreaViewportFocusRing');
  });

  it('hides the scrollbars while there is nothing to scroll, by default', () => {
    render(<ScrollArea>Text</ScrollArea>);
    const bars = scrollbars();
    expect(bars).toHaveLength(2);
    for (const bar of bars) expect(bar.style.display).toBe('none');
  });

  it('shows both scrollbars with type always', () => {
    render(
      <ScrollArea type="always" size={{ initial: '1', md: '3' }} radius="full">
        Text
      </ScrollArea>,
    );
    const [horizontal, vertical] = scrollbars();
    expect(horizontal?.dataset.orientation).toBe('horizontal');
    expect(vertical?.dataset.orientation).toBe('vertical');
    for (const bar of [horizontal, vertical]) {
      expect(bar?.className).toBe(
        'st-ScrollAreaScrollbar st-type-always st-r-size-1 md:st-r-size-3',
      );
      expect(bar?.dataset.radius).toBe('full');
      expect(bar?.style.display).not.toBe('none');
      expect(bar?.querySelector('.st-ScrollAreaThumb')).not.toBeNull();
    }
  });

  it.each([
    ['vertical', ['vertical']],
    ['horizontal', ['horizontal']],
    ['both', ['horizontal', 'vertical']],
  ] as const)('scrollbars="%s" renders those bars', (value, orientations) => {
    render(
      <ScrollArea type="always" scrollbars={value}>
        Text
      </ScrollArea>,
    );
    expect(scrollbars().map((bar) => bar.dataset.orientation)).toEqual(orientations);
  });

  it('renders the root as another element, with the children in the viewport', () => {
    render(
      <ScrollArea render={<section />} aria-label="Area">
        Text
      </ScrollArea>,
    );
    const viewport = screen.getByLabelText('Area');
    expect(viewport.parentElement?.tagName).toBe('SECTION');
    expect(viewport.textContent).toBe('Text');
  });
});

describe('ScrollArea styles', () => {
  let removeStyles: () => void;
  beforeAll(() => {
    removeStyles = addStyles();
  });
  afterAll(() => {
    removeStyles();
  });

  it.each([
    ['1', '4px'],
    ['2', '8px'],
    ['3', '12px'],
  ] as const)('size %s makes the bars %s thick', (size, thickness) => {
    render(
      <div className="stomme">
        <ScrollArea type="always" size={size}>
          Text
        </ScrollArea>
      </div>,
    );
    const [horizontal, vertical] = scrollbars();
    expect(horizontal && getComputedStyle(horizontal).height).toBe(thickness);
    expect(vertical && getComputedStyle(vertical).width).toBe(thickness);
  });

  it.each([
    ['vertical', 'hidden', 'auto'],
    ['horizontal', 'auto', 'hidden'],
    ['both', 'auto', 'auto'],
  ] as const)('scrollbars="%s" clips the axis without a bar', (value, overflowX, overflowY) => {
    render(
      <div className="stomme">
        <ScrollArea scrollbars={value} aria-label="Area">
          Text
        </ScrollArea>
      </div>,
    );
    const style = getComputedStyle(screen.getByLabelText('Area'));
    expect([style.overflowX, style.overflowY]).toEqual([overflowX, overflowY]);
  });

  it('shows a bar only while ui-sdk marks it visible', () => {
    render(
      <div className="stomme">
        <ScrollArea type="always">Text</ScrollArea>
      </div>,
    );
    const [bar] = scrollbars();
    if (!bar) throw new Error('expected a scrollbar');
    bar.removeAttribute('data-visible');
    expect(getComputedStyle(bar).opacity).toBe('0');
    bar.setAttribute('data-visible', '');
    expect(getComputedStyle(bar).opacity).toBe('1');
  });

  it('takes margins on the root', () => {
    render(
      <div className="stomme">
        <ScrollArea aria-label="Area" mx="2">
          Text
        </ScrollArea>
      </div>,
    );
    const root = screen.getByLabelText('Area').parentElement;
    expect(root && margins(root)).toBe('0px 8px 0px 8px');
  });
});
