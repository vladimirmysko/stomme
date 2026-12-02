import { cleanup, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

import { addStyles, margins } from '../../test/styles';
import { ScrollArea } from '.';

afterEach(cleanup);

/**
 * jsdom has no layout, so nothing overflows and Base UI unmounts the bars.
 * This makes every element 100px square with 500px of content, until disposed.
 */
function overflow(): Disposable {
  const spies = [
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(100),
    vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(100),
    vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockReturnValue(500),
    vi.spyOn(HTMLElement.prototype, 'scrollHeight', 'get').mockReturnValue(500),
  ];
  return {
    [Symbol.dispose]() {
      for (const spy of spies) spy.mockRestore();
    },
  };
}

/** The mounted scrollbars, in order (horizontal, then vertical). */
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
    expect(viewport.className).toContain('st-ScrollAreaViewport');
    const content = screen.getByText('Text').parentElement;
    expect(content?.className).toBe('st-ScrollAreaContent');
    expect(content?.parentElement).toBe(viewport);
    const root = viewport.parentElement;
    expect(root?.className).toBe('st-ScrollAreaRoot st-r-mt-3 mine');
    expect(root?.style.height).toBe('180px');
    expect(viewport.nextElementSibling?.className).toBe('st-ScrollAreaViewportFocusRing');
  });

  it('mounts no scrollbar while there is nothing to scroll, by default', () => {
    render(<ScrollArea>Text</ScrollArea>);
    expect(scrollbars()).toEqual([]);
  });

  it('keeps both scrollbars mounted with type always', () => {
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
      expect(bar?.querySelector('.st-ScrollAreaThumb')).not.toBeNull();
    }
  });

  it.each([
    ['vertical', ['vertical'], 'hidden', 'scroll'],
    ['horizontal', ['horizontal'], 'scroll', 'hidden'],
    ['both', ['horizontal', 'vertical'], 'scroll', 'scroll'],
  ] as const)(
    'scrollbars="%s" renders those bars and clips the other axis',
    (value, orientations, overflowX, overflowY) => {
      render(
        <ScrollArea type="always" scrollbars={value} aria-label="Area">
          Text
        </ScrollArea>,
      );
      expect(scrollbars().map((bar) => bar.dataset.orientation)).toEqual(orientations);
      const viewport = screen.getByLabelText('Area');
      expect(viewport.style.overflowX || viewport.style.overflow).toBe(overflowX);
      expect(viewport.style.overflowY || viewport.style.overflow).toBe(overflowY);
    },
  );

  it.each([
    ['hover', undefined, undefined],
    ['hover', 300, '300ms'],
    ['scroll', undefined, '100ms'],
    ['scroll', 1000, '500ms'],
    ['scroll', 200, undefined],
  ] as const)(
    'type %s with scrollHideDelay %s waits %s past Base UI before fading out',
    async (type, delay, expected) => {
      using _ = overflow();
      render(
        <ScrollArea type={type} scrollHideDelay={delay}>
          Text
        </ScrollArea>,
      );
      const bars = await waitFor(() => {
        expect(scrollbars()).toHaveLength(2);
        return scrollbars();
      });
      for (const bar of bars) {
        expect(bar.className).toContain(`st-type-${type}`);
        const value = bar.style.getPropertyValue('--scrollarea-scroll-hide-delay');
        expect(value || undefined).toBe(expected);
      }
    },
  );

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

  it('shows always bars, and hover bars only while hovered', async () => {
    render(
      <div className="stomme">
        <ScrollArea type="always">Text</ScrollArea>
      </div>,
    );
    const [bar] = scrollbars();
    expect(bar && getComputedStyle(bar).opacity).toBe('1');
    cleanup();
    using _ = overflow();
    render(
      <div className="stomme">
        <ScrollArea>Text</ScrollArea>
      </div>,
    );
    const [hover] = await waitFor(() => {
      expect(scrollbars()).toHaveLength(2);
      return scrollbars();
    });
    expect(hover && getComputedStyle(hover).opacity).toBe('0');
    hover?.setAttribute('data-hovering', '');
    expect(hover && getComputedStyle(hover).opacity).toBe('1');
  });

  it('hides the thumb of a bar whose axis has nothing to scroll', () => {
    render(
      <div className="stomme">
        <ScrollArea type="always">Text</ScrollArea>
      </div>,
    );
    const [bar] = scrollbars();
    const thumb = bar?.querySelector('.st-ScrollAreaThumb');
    expect(thumb && getComputedStyle(thumb).display).toBe('none');
    bar?.setAttribute('data-has-overflow-x', '');
    expect(thumb && getComputedStyle(thumb).display).not.toBe('none');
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
