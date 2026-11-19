import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Heading } from './heading';

afterEach(cleanup);

describe('Heading', () => {
  it('renders an h1 at size 6 by default', () => {
    render(<Heading>Title</Heading>);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading.className).toBe('st-Heading st-r-size-6');
  });

  it('takes its level from render, independently of the size', () => {
    render(<Heading render={<h3 />} size="2" weight="medium" color="jade" trim="start" />);
    const heading = screen.getByRole('heading', { level: 3 });
    expect(heading.className).toBe('st-Heading st-r-size-2 st-r-weight-medium st-r-lt-start');
    expect(heading.dataset.accentColor).toBe('jade');
  });
});
