import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Em } from './em/em';
import { Quote } from './quote/quote';
import { Strong } from './strong/strong';

afterEach(cleanup);

describe.each([
  ['Em', Em, 'EM'],
  ['Quote', Quote, 'Q'],
  ['Strong', Strong, 'STRONG'],
] as const)('%s', (name, Component, tagName) => {
  it('renders its element with wrap and truncate', () => {
    render(
      <Component data-testid="el" wrap={{ initial: 'nowrap', md: 'wrap' }} truncate>
        x
      </Component>,
    );
    const el = screen.getByTestId('el');
    expect(el.tagName).toBe(tagName);
    expect(el.className).toBe(`st-${name} st-truncate st-r-tw-nowrap md:st-r-tw-wrap`);
  });
});
