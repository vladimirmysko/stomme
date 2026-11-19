import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Grid } from './grid';

afterEach(cleanup);

describe('Grid', () => {
  it('maps the grid props to classes and custom properties', () => {
    render(
      <Grid
        data-testid="grid"
        columns={{ initial: '1', md: '3' }}
        rows="repeat(2, 64px)"
        areas={'"a b"'}
        flow="row-dense"
        gap="2"
      />,
    );
    const grid = screen.getByTestId('grid');
    expect(grid.className).toBe(
      'st-Grid st-r-gta st-r-gtc-1 md:st-r-gtc-3 st-r-gtr st-r-gaf-row-dense st-r-gap-2',
    );
    expect(grid.style.getPropertyValue('--st-gtr')).toBe('repeat(2, 64px)');
    expect(grid.style.getPropertyValue('--st-gta')).toBe('"a b"');
  });
});
