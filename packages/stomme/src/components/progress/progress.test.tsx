import { cleanup, render, screen } from '@testing-library/react';
import * as React from 'react';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { addStyles } from '../../test/styles';
import { Progress } from './progress';

afterEach(cleanup);

describe('Progress', () => {
  it('renders an indeterminate surface size 2 bar without a value', () => {
    render(<Progress aria-label="Uploading" />);
    const bar = screen.getByRole('progressbar', { name: 'Uploading' });
    expect(bar.tagName).toBe('DIV');
    expect(bar.className).toBe('st-ProgressRoot st-variant-surface st-r-size-2');
    expect(bar.hasAttribute('data-indeterminate')).toBe(true);
    expect(bar.hasAttribute('aria-valuenow')).toBe(false);
    const indicator = bar.querySelector<HTMLElement>('.st-ProgressIndicator');
    expect(indicator?.hasAttribute('data-indeterminate')).toBe(true);
    expect(indicator?.style.width).toBe('');
  });

  it('fills to its value, between min and max', () => {
    render(<Progress aria-label="Uploading" value={30} min={20} max={70} />);
    const bar = screen.getByRole('progressbar');
    expect(bar.getAttribute('aria-valuenow')).toBe('30');
    expect(bar.hasAttribute('data-progressing')).toBe(true);
    expect(bar.querySelector<HTMLElement>('.st-ProgressIndicator')?.style.width).toBe('20%');
  });

  it('is complete at its max', () => {
    render(<Progress aria-label="Uploading" value={100} />);
    expect(screen.getByRole('progressbar').hasAttribute('data-complete')).toBe(true);
  });

  it('maps size, variant, colour, contrast, radius, margins and className', () => {
    render(
      <Progress
        aria-label="Uploading"
        size={{ initial: '1', md: '3' }}
        variant="soft"
        color="crimson"
        highContrast
        radius="none"
        mt="2"
        className="mine"
      />,
    );
    const bar = screen.getByRole('progressbar');
    expect(bar.className).toBe(
      'st-ProgressRoot st-variant-soft st-high-contrast st-r-size-1 md:st-r-size-3 st-r-mt-2 mine',
    );
    expect(bar.dataset.accentColor).toBe('crimson');
    expect(bar.dataset.radius).toBe('none');
  });

  it('sets the duration only while indeterminate, under the user style', () => {
    const { rerender } = render(
      <Progress aria-label="Uploading" duration="30s" style={{ maxWidth: 300 }} />,
    );
    const bar = screen.getByRole('progressbar');
    expect(bar.style.getPropertyValue('--progress-duration')).toBe('30s');
    expect(bar.style.maxWidth).toBe('300px');
    rerender(<Progress aria-label="Uploading" duration="30s" value={50} />);
    expect(bar.style.getPropertyValue('--progress-duration')).toBe('');
  });

  it('gives ref, render and other props to the root, and keeps className functions', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <Progress
        ref={ref}
        id="upload"
        aria-label="Uploading"
        value={100}
        render={<section />}
        className={(state) => state.status}
      />,
    );
    const bar = screen.getByRole('progressbar');
    expect(ref.current).toBe(bar);
    expect(bar.tagName).toBe('SECTION');
    expect(bar.id).toBe('upload');
    expect(bar.className).toBe('st-ProgressRoot st-variant-surface st-r-size-2 complete');
  });
});

describe('Progress sizes', () => {
  let removeStyles: () => void;
  beforeAll(() => {
    removeStyles = addStyles();
  });
  afterAll(() => {
    removeStyles();
  });

  it('are 4px, 6px and 8px tall', () => {
    const { container } = render(
      <div className="stomme">
        {(['1', '2', '3'] as const).map((size) => (
          <Progress key={size} aria-label={size} size={size} value={50} />
        ))}
      </div>,
    );
    const heights = [...container.querySelectorAll<HTMLElement>('.st-ProgressRoot')].map(
      (bar) => getComputedStyle(bar).height,
    );
    expect(heights).toEqual(['4px', '6px', '8px']);
  });
});
