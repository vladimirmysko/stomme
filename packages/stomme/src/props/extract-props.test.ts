import type * as React from 'react';
import { describe, expect, it } from 'vitest';

import { gridPropDefs } from '../components/grid/grid.props';
import { extractProps } from './extract-props';
import { layoutPropDefs } from './layout.props';
import { marginPropDefs } from './margin.props';
import type { PropsOf } from './prop-def';

const defs = { ...layoutPropDefs, ...marginPropDefs, ...gridPropDefs };

type Props = PropsOf<typeof defs> & {
  id?: string;
  className?: string;
  style?: React.CSSProperties;
};

const extract = (props: Props, className = 'st-Box') => extractProps(props, defs, className);

describe('extractProps', () => {
  it('turns listed values into classes and keeps other props', () => {
    const result = extract({ p: '3', m: '-2', position: 'relative', id: 'x' });
    expect(result).toEqual({
      id: 'x',
      className: 'st-Box st-r-p-3 st-r-position-relative st-r-m--2',
      style: undefined,
    });
  });

  it('prefixes classes per breakpoint, smallest first', () => {
    const result = extract({ p: { lg: '5', initial: '1', sm: '3' } });
    expect(result.className).toBe('st-Box st-r-p-1 sm:st-r-p-3 lg:st-r-p-5');
  });

  it('sets other values through a custom property per breakpoint', () => {
    const result = extract({ width: { initial: '100%', md: '640px' }, mx: 'auto' });
    expect(result.className).toBe('st-Box st-r-w md:st-r-w st-r-mx-auto');
    expect(result.style).toEqual({ '--st-w': '100%', '--st-w-md': '640px' });
  });

  it('turns a number of grid tracks into equal columns', () => {
    const result = extract({ columns: { initial: '3', md: '12' } }, 'st-Grid');
    expect(result.className).toBe('st-Grid st-r-gtc-3 md:st-r-gtc');
    expect(result.style).toEqual({ '--st-gtc-md': 'repeat(12, minmax(0, 1fr))' });
  });

  it('joins user classes last and lets user styles win', () => {
    const result = extract({
      p: '10px',
      className: 'mine',
      style: { color: 'red', '--st-p': '2px' } as React.CSSProperties,
    });
    expect(result.className).toBe('st-Box st-r-p mine');
    expect(result.style).toEqual({ '--st-p': '2px', color: 'red' });
  });

  it('drops empty, unknown-breakpoint and unlisted enum values', () => {
    const result = extract(
      // @ts-expect-error: `huge` is not a breakpoint and `floating` is not a position.
      { p: '', m: { huge: '3' }, position: 'floating' },
    );
    expect(result.className).toBe('st-Box');
  });
});
