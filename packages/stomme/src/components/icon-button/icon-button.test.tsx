import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

import { Cross2Icon, MagnifyingGlassIcon } from '../../icons';
import { addStyles, margins } from '../../test/styles';
import { buttonSizes } from '../base-button/base-button.props';
import { buttonPropDefs } from '../button/button.props';
import { IconButton } from './icon-button';
import { iconButtonPropDefs } from './icon-button.props';

afterEach(cleanup);

describe('IconButton', () => {
  it('renders a solid size 2 button of type button, named by aria-label', () => {
    render(
      <IconButton aria-label="Search">
        <MagnifyingGlassIcon />
      </IconButton>,
    );
    const button = screen.getByRole('button', { name: 'Search' });
    expect(button.tagName).toBe('BUTTON');
    expect(button.getAttribute('type')).toBe('button');
    expect(button.className).toBe('st-BaseButton st-IconButton st-variant-solid st-r-size-2');
    expect(button.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('takes its name from a labelled icon too', () => {
    render(
      <IconButton variant="ghost">
        <Cross2Icon aria-label="Close" />
      </IconButton>,
    );
    expect(screen.getByRole('button', { name: 'Close' })).toBeDefined();
  });

  it('maps size, variant, colour, contrast, radius and margins', () => {
    render(
      <IconButton
        aria-label="Search"
        size={{ initial: '1', md: '4' }}
        variant="ghost"
        color="crimson"
        highContrast
        radius="full"
        mr="2"
        className="mine"
      >
        <MagnifyingGlassIcon />
      </IconButton>,
    );
    const button = screen.getByRole('button');
    expect(button.className).toBe(
      'st-BaseButton st-IconButton st-variant-ghost st-high-contrast st-r-size-1 md:st-r-size-4 st-r-mr-2 mine',
    );
    expect(button.dataset.accentColor).toBe('crimson');
    expect(button.dataset.radius).toBe('full');
  });

  it('keeps its name and focus while loading', () => {
    const onClick = vi.fn();
    render(
      <IconButton aria-label="Search" loading size="3" onClick={onClick}>
        <MagnifyingGlassIcon />
      </IconButton>,
    );
    const button = screen.getByRole('button', { name: 'Search' });
    expect(button.hasAttribute('disabled')).toBe(false);
    expect(button.getAttribute('aria-disabled')).toBe('true');
    expect(button.querySelector('.st-Spinner')?.className).toBe('st-Spinner st-r-size-2');
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('forwards its ref and renders another element through render', () => {
    const ref = React.createRef<HTMLElement>();
    render(
      <IconButton aria-label="Search" ref={ref} render={<span />} nativeButton={false}>
        <MagnifyingGlassIcon />
      </IconButton>,
    );
    const button = screen.getByRole('button', { name: 'Search' });
    expect(button.tagName).toBe('SPAN');
    expect(ref.current).toBe(button);
  });
});

describe('IconButton sizes', () => {
  const declarations = (defs: typeof iconButtonPropDefs, size: (typeof buttonSizes)[number]) =>
    defs.size.rules?.(size)['&'];

  it('sizes icons as radix-ui.com does, and pads a ghost button as Radix does', () => {
    expect(
      buttonSizes.map(
        (size) => declarations(iconButtonPropDefs, size)?.['--base-button-icon-size'],
      ),
    ).toEqual([15, 18, 22, 26].map((px) => `calc(${px}px * var(--scaling))`));
    expect(
      buttonSizes.map(
        (size) => declarations(iconButtonPropDefs, size)?.['--icon-button-ghost-padding'],
      ),
    ).toEqual(['var(--space-1)', 'calc(var(--space-1) * 1.5)', 'var(--space-2)', 'var(--space-3)']);
  });

  it('shares height and radius with Button, but not the icon size', () => {
    for (const size of buttonSizes) {
      const icon = declarations(iconButtonPropDefs, size);
      const button = declarations(buttonPropDefs, size);
      expect(icon?.['--base-button-height']).toBe(button?.['--base-button-height']);
      expect(icon?.['border-radius']).toBe(button?.['border-radius']);
    }
    expect(
      buttonSizes.map((size) => declarations(buttonPropDefs, size)?.['--base-button-icon-size']),
    ).toEqual([16, 16, 18, 20].map((px) => `calc(${px}px * var(--scaling))`));
  });
});

describe('IconButton margins', () => {
  let removeStyles: () => void;
  beforeAll(() => {
    removeStyles = addStyles();
  });
  afterAll(() => {
    removeStyles();
  });

  const button = (props: React.ComponentProps<typeof IconButton>) => {
    render(
      <div className="stomme">
        <IconButton aria-label="Search" {...props}>
          <MagnifyingGlassIcon />
        </IconButton>
      </div>,
    );
    return screen.getByRole('button');
  };

  // Size 2: the ghost padding is 1.5 × space-1 (6px) on every side.
  it('pulls a ghost icon button back by its padding', () => {
    expect(margins(button({ variant: 'ghost' }))).toBe('-6px -6px -6px -6px');
  });

  it('adds margin props to the offset, longhands over shorthands', () => {
    expect(margins(button({ variant: 'ghost', mt: '2' }))).toBe('2px -6px -6px -6px');
    cleanup();
    expect(margins(button({ variant: 'ghost', size: '3', m: '1', mr: '3', mb: '12px' }))).toBe(
      // Size 3: space-2 (8px).
      '-4px 4px 4px -4px',
    );
  });

  it('replaces the offset with auto', () => {
    expect(margins(button({ variant: 'ghost', ml: 'auto' }))).toBe('-6px -6px -6px auto');
  });

  it('sets the margin of the other variants as given', () => {
    expect(margins(button({ variant: 'surface', mt: '2' }))).toBe('8px 0px 0px 0px');
  });
});
