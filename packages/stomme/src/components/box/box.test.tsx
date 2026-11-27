import { cleanup, render, screen } from '@testing-library/react';
import * as React from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { Box } from './box';

afterEach(cleanup);

describe('Box', () => {
  it('renders a div with utility classes and passes other props through', () => {
    render(<Box data-testid="box" p="3" display={{ initial: 'none', md: 'block' }} title="t" />);
    const box = screen.getByTestId('box');
    expect(box.tagName).toBe('DIV');
    expect(box.className).toBe('st-Box st-r-display-none md:st-r-display-block st-r-p-3');
    expect(box.title).toBe('t');
    expect(box.hasAttribute('p')).toBe(false);
  });

  it('puts arbitrary values in custom properties', () => {
    render(<Box data-testid="box" width="50%" style={{ color: 'red' }} />);
    const box = screen.getByTestId('box');
    expect(box.style.getPropertyValue('--st-w')).toBe('50%');
    expect(box.style.color).toBe('red');
  });

  it('renders another element through the render prop, merging classes', () => {
    render(<Box data-testid="box" m="2" render={<section className="own" />} />);
    const box = screen.getByTestId('box');
    expect(box.tagName).toBe('SECTION');
    expect(box.className).toBe('st-Box st-r-m-2 own');
  });

  it('forwards its ref', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Box ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
