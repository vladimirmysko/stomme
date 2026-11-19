import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Flex } from './flex';

afterEach(cleanup);

describe('Flex', () => {
  it('maps the flex props to classes', () => {
    render(
      <Flex
        data-testid="flex"
        direction={{ initial: 'column', sm: 'row' }}
        align="center"
        justify="between"
        wrap="wrap"
        gap="3"
        gapY="1rem"
      />,
    );
    const flex = screen.getByTestId('flex');
    expect(flex.className).toBe(
      'st-Flex st-r-fd-column sm:st-r-fd-row st-r-ai-center st-r-jc-between st-r-fw-wrap st-r-gap-3 st-r-rg',
    );
    expect(flex.style.getPropertyValue('--st-rg')).toBe('1rem');
  });

  it('takes the shared layout props', () => {
    render(<Flex data-testid="flex" flexGrow="1" px="4" />);
    expect(screen.getByTestId('flex').className).toBe('st-Flex st-r-px-4 st-r-fg-1');
  });
});
