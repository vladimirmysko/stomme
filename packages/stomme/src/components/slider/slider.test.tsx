import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

import { addStyles } from '../../test/styles';
import { Slider } from './slider';

// jsdom has no layout, so Base UI can't measure where the `edge`-aligned thumbs
// go and keeps them `visibility: hidden`: queries for them pass `hidden: true`.
afterEach(cleanup);

describe('Slider', () => {
  it('renders a surface size 2 slider with one thumb', () => {
    render(<Slider defaultValue={30} aria-label="Volume" />);
    const root = screen.getByRole('group', { name: 'Volume' });
    expect(root.className).toBe('st-SliderRoot st-variant-surface st-r-size-2');
    const thumb = screen.getByRole('slider', { hidden: true });
    expect(thumb.getAttribute('aria-label')).toBe('Volume');
    expect(thumb.getAttribute('value')).toBe('30');
    expect(root.querySelector('.st-SliderControl > .st-SliderTrack > .st-SliderRange')).not.toBe(
      null,
    );
    expect(root.querySelectorAll('.st-SliderControl > .st-SliderThumb')).toHaveLength(1);
  });

  it('renders one thumb per value of a range, named by getAriaLabel', () => {
    render(
      <Slider
        defaultValue={[20, 80]}
        aria-label="Price"
        getAriaLabel={(index) => (index === 0 ? 'Minimum' : 'Maximum')}
      />,
    );
    const thumbs = screen.getAllByRole('slider', { hidden: true });
    expect(thumbs.map((thumb) => thumb.getAttribute('aria-label'))).toEqual(['Minimum', 'Maximum']);
    expect(thumbs.map((thumb) => thumb.getAttribute('value'))).toEqual(['20', '80']);
    expect(
      [...document.querySelectorAll('.st-SliderThumb')].map((thumb) =>
        thumb.getAttribute('data-index'),
      ),
    ).toEqual(['0', '1']);
  });

  it('is controlled through value and onValueChange', () => {
    const onValueChange = vi.fn();
    render(<Slider value={50} onValueChange={onValueChange} aria-label="Volume" />);
    const thumb = screen.getByRole('slider', { hidden: true });
    fireEvent.keyDown(thumb, { key: 'ArrowRight' });
    expect(onValueChange).toHaveBeenCalledWith(51, expect.anything());
    expect(thumb.getAttribute('value')).toBe('50');
  });

  it('gives tabIndex and getAriaValueText to the thumbs', () => {
    render(
      <Slider
        defaultValue={40}
        aria-label="Volume"
        tabIndex={-1}
        getAriaValueText={(formatted) => `${formatted} percent`}
      />,
    );
    const thumb = screen.getByRole('slider', { hidden: true });
    expect(thumb.tabIndex).toBe(-1);
    expect(thumb.getAttribute('aria-valuetext')).toBe('40 percent');
  });

  it('maps size, variant, colour, contrast, radius, margins and className', () => {
    render(
      <Slider
        aria-label="Volume"
        size={{ initial: '1', md: '3' }}
        variant="soft"
        color="crimson"
        highContrast
        radius="none"
        mt="2"
        className="mine"
      />,
    );
    const root = screen.getByRole('group');
    expect(root.className).toBe(
      'st-SliderRoot st-variant-soft st-high-contrast st-r-size-1 md:st-r-size-3 st-r-mt-2 mine',
    );
    expect(root.dataset.accentColor).toBe('crimson');
    expect(root.dataset.radius).toBe('none');
  });

  it('marks every part disabled and vertical', () => {
    render(<Slider aria-label="Volume" disabled orientation="vertical" />);
    for (const part of ['Root', 'Control', 'Track', 'Range', 'Thumb']) {
      const element = document.querySelector(`.st-Slider${part}`);
      expect(element?.hasAttribute('data-disabled')).toBe(true);
      expect(element?.getAttribute('data-orientation')).toBe('vertical');
    }
    expect(screen.getByRole('slider', { hidden: true }).hasAttribute('disabled')).toBe(true);
  });

  it('gives ref, render, style and other props to the root, and keeps className functions', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <Slider
        ref={ref}
        id="volume"
        aria-label="Volume"
        render={<section />}
        style={{ maxWidth: 300 }}
        className={(state) => (state.dragging ? 'dragging' : 'idle')}
      />,
    );
    const root = screen.getByRole('group');
    expect(ref.current).toBe(root);
    expect(root.tagName).toBe('SECTION');
    expect(root.id).toBe('volume');
    expect(root.style.maxWidth).toBe('300px');
    expect(root.className).toBe('st-SliderRoot st-variant-surface st-r-size-2 idle');
  });
});

describe('Slider sizes', () => {
  let removeStyles: () => void;
  beforeAll(() => {
    removeStyles = addStyles();
  });
  afterAll(() => {
    removeStyles();
  });

  it('have 6px, 8px and 10px tracks, and thumbs 4px bigger', () => {
    const { container } = render(
      <div className="stomme">
        {(['1', '2', '3'] as const).map((size) => (
          <Slider key={size} aria-label={size} size={size} />
        ))}
      </div>,
    );
    const heights = [...container.querySelectorAll('.st-SliderControl')].map(
      (control) => getComputedStyle(control).height,
    );
    const widths = [...container.querySelectorAll('.st-SliderThumb')].map(
      (thumb) => getComputedStyle(thumb).width,
    );
    expect(heights.map((height, index) => [height, widths[index]])).toEqual([
      ['6px', '10px'],
      ['8px', '12px'],
      ['10px', '14px'],
    ]);
  });
});
