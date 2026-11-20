import { describe, expect, it } from 'vitest';

import { iconInsets } from './icon-bounds';
import { radixShapes, type Shape } from './icons';

const path = (d: string): Shape => ({ tag: 'path', attributes: [['d', d]] });

describe('iconInsets', () => {
  it('measures straight segments', () => {
    expect(iconInsets([path('M2 1L4 3H11V12Z')])).toEqual({ left: 2, right: 4 });
  });

  it('finds where a curve turns, not just its end points', () => {
    // From (5, 2) to (5, 12), bulging right to x = 5 + 0.75 × 8 = 11.
    expect(iconInsets([path('M5 2C13 2 13 12 5 12Z')])).toEqual({ left: 5, right: 4 });
  });

  it('reads exponents as part of a number', () => {
    expect(iconInsets([path('M2e0 1L1.3e1 1')])).toEqual({ left: 2, right: 2 });
  });

  it('measures rects and circles, and turns rects by their transform', () => {
    const rect: Shape = {
      tag: 'rect',
      attributes: [
        ['x', '1'],
        ['y', '7'],
        ['width', '6'],
        ['height', '1'],
      ],
    };
    const circle: Shape = {
      tag: 'circle',
      attributes: [
        ['cx', '10'],
        ['cy', '7.5'],
        ['r', '2'],
      ],
    };
    expect(iconInsets([rect, circle])).toEqual({ left: 1, right: 3 });
    // A 6 by 1 bar at x 1 to 7, turned upright about (4, 7.5): x 3.5 to 4.5.
    const upright = (transform: string): Shape => ({
      ...rect,
      attributes: [...rect.attributes, ['transform', transform]],
    });
    expect(iconInsets([upright('rotate(90 4 7.5)')])).toEqual({ left: 3.5, right: 10.5 });
    expect(iconInsets([upright('matrix(1 0 0 1 2 0)')])).toEqual({ left: 3, right: 6 });
  });

  it('counts shapes past the frame as touching it', () => {
    expect(iconInsets([path('M-1 0H16')])).toEqual({ left: 0, right: 0 });
  });

  it('rejects what it cannot measure', () => {
    expect(() => iconInsets([path('M1 1A2 2 0 0 1 5 5')])).toThrow('Unsupported path command');
    expect(() => iconInsets([{ tag: 'ellipse', attributes: [] }])).toThrow('Unsupported shape');
  });

  it('matches the drawings of known Radix icons', () => {
    expect(iconInsets(radixShapes('plus'))).toEqual({ left: 2.25, right: 2.25 });
    expect(iconInsets(radixShapes('chevron-right'))).toEqual({ left: 6, right: 4.25 });
    expect(iconInsets(radixShapes('bookmark'))).toEqual({ left: 3, right: 3 });
  });
});
