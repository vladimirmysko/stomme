import { describe, expect, it } from 'vitest';

import { mergeClassName, mergeStyle } from './state-props';

describe('mergeClassName', () => {
  it('joins strings, own classes first', () => {
    expect(mergeClassName('st-a', 'mine')).toBe('st-a mine');
    expect(mergeClassName('st-a', undefined)).toBe('st-a');
  });

  it('keeps a function of state', () => {
    const merged = mergeClassName<{ on: boolean }>('st-a', (state) =>
      state.on ? 'on' : undefined,
    );
    if (typeof merged !== 'function') throw new Error('expected a function');
    expect(merged({ on: true })).toBe('st-a on');
    expect(merged({ on: false })).toBe('st-a');
  });
});

describe('mergeStyle', () => {
  it('applies the user style over the own one', () => {
    expect(mergeStyle({ color: 'red', top: 0 }, { color: 'blue' })).toEqual({
      color: 'blue',
      top: 0,
    });
    expect(mergeStyle(undefined, { color: 'blue' })).toEqual({ color: 'blue' });
  });

  it('keeps a function of state', () => {
    const merged = mergeStyle<{ on: boolean }>({ top: 0 }, (state) => ({
      opacity: state.on ? 1 : 0,
    }));
    if (typeof merged !== 'function') throw new Error('expected a function');
    expect(merged({ on: true })).toEqual({ top: 0, opacity: 1 });
  });
});
