import { cleanup, render, screen } from '@testing-library/react';
import type * as React from 'react';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { Box } from '../components/box';
import { Heading } from '../components/heading';
import { Text } from '../components/text';
import { addStyles, margins } from '../test/styles';
import type { MarginProps } from './margin.props';

afterEach(cleanup);

// Margins go through `--margin-*` and their overrides
// (docs/decisions/0011-margin-overrides.md); outside a ghost button they must
// come out as plain margins. jsdom's window is 1024px wide: `md` applies, `lg`
// doesn't.
describe('margin props', () => {
  let removeStyles: () => void;
  beforeAll(() => {
    removeStyles = addStyles();
  });
  afterAll(() => {
    removeStyles();
  });

  const cases: [string, MarginProps, string][] = [
    ['no margin', {}, '0px 0px 0px 0px'],
    ['zero', { m: '0' }, '0px 0px 0px 0px'],
    ['a step on every side', { m: '2' }, '8px 8px 8px 8px'],
    ['negative steps', { mx: '-2', mb: '-1' }, '0px -8px -4px -8px'],
    ['a longhand over a shorthand', { m: '2', my: '1', mt: '3' }, '12px 8px 4px 8px'],
    ['a longhand over auto', { m: 'auto', mt: '1' }, '4px auto auto auto'],
    ['auto over a shorthand', { m: '1', mt: 'auto' }, 'auto 4px 4px 4px'],
    ['arbitrary values', { mt: '10px', ml: 'calc(2px + 3px)' }, '10px 0px 0px 5px'],
    [
      'the widest matching breakpoint',
      { mt: { initial: '2', md: '4', lg: '6' } },
      '16px 0px 0px 0px',
    ],
    ['a shorthand at a wider breakpoint', { mt: '3', m: { md: '1' } }, '4px 4px 4px 4px'],
    ['auto at a wider breakpoint', { ml: '2', mx: { md: 'auto' } }, '0px auto 0px auto'],
    ['a step after auto', { ml: 'auto', mx: { md: '-3' } }, '0px -12px 0px -12px'],
  ];

  it.each(cases)('sets %s', (_, props, expected) => {
    render(<Box className="stomme" data-testid="box" {...props} />);
    expect(margins(screen.getByTestId('box'))).toBe(expected);
  });

  const typography: [string, React.ReactElement][] = [
    ['Text', <Text key="text" mt="2" mx="1" data-testid="it" />],
    ['Heading', <Heading key="heading" mt="2" mx="1" data-testid="it" />],
  ];

  it.each(typography)('sets margins on %s, which resets its own', (_, element) => {
    render(<div className="stomme">{element}</div>);
    expect(margins(screen.getByTestId('it'))).toBe('8px 4px 0px 4px');
  });
});
