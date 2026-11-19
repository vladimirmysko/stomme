import { describe, expect, it } from 'vitest';

import { mapResponsive } from './breakpoints';

describe('mapResponsive', () => {
  const double = (value: string) => value + value;

  it('maps a single value', () => {
    expect(mapResponsive('1', double)).toBe('11');
  });

  it('maps each breakpoint and keeps only the ones given', () => {
    expect(mapResponsive({ initial: '1', md: '2' }, double)).toEqual({ initial: '11', md: '22' });
  });

  it('leaves undefined alone', () => {
    expect(mapResponsive(undefined, double)).toBeUndefined();
  });
});
