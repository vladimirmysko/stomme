import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { VisuallyHidden } from './visually-hidden';

afterEach(cleanup);

describe('VisuallyHidden', () => {
  it('names a control without drawing the text', () => {
    render(
      <button type="button">
        <VisuallyHidden className="x">Close</VisuallyHidden>
      </button>,
    );
    expect(screen.getByRole('button', { name: 'Close' })).toBeDefined();
    expect(screen.getByText('Close').className).toBe('st-VisuallyHidden x');
  });

  it('renders another element through render', () => {
    render(<VisuallyHidden render={<h2 />}>Section</VisuallyHidden>);
    expect(screen.getByRole('heading', { name: 'Section' }).className).toBe('st-VisuallyHidden');
  });
});
