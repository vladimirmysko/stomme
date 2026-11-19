import { describe, expect, it } from 'vitest';

import { accentColors, getNaturalGray, grayColors } from './colors';

describe('getNaturalGray', () => {
  it('pairs every accent with a known gray', () => {
    for (const accent of accentColors) {
      expect(grayColors).toContain(getNaturalGray(accent));
    }
  });

  it('pairs blue-ish accents with slate', () => {
    expect(getNaturalGray('indigo')).toBe('slate');
    expect(getNaturalGray('sky')).toBe('slate');
  });
});
