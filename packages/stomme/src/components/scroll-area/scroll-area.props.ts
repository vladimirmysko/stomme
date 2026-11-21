import type { PropDef } from '../../props/prop-def';

export const scrollAreaSizes = ['1', '2', '3'] as const;
export type ScrollAreaSize = (typeof scrollAreaSizes)[number];

export const scrollAreaScrollbars = ['vertical', 'horizontal', 'both'] as const;
export type ScrollAreaScrollbars = (typeof scrollAreaScrollbars)[number];

const scrollbarThickness: Record<ScrollAreaSize, string> = {
  '1': 'var(--space-1)',
  '2': 'var(--space-2)',
  '3': 'var(--space-3)',
};

export const scrollAreaScrollbarPropDefs: { size: PropDef<ScrollAreaSize, false> } = {
  /** Thickness of the scrollbars, as custom properties scroll-area.css reads: 4, 8 or 12px. */
  size: {
    className: 'size',
    properties: [],
    values: scrollAreaSizes,
    arbitrary: false,
    scope: '.st-ScrollAreaScrollbar',
    rules: (size) => ({
      '&': {
        '--scrollarea-scrollbar-size': scrollbarThickness[size],
        '--scrollarea-scrollbar-border-radius': 'max(var(--radius-1), var(--radius-full))',
      },
    }),
  },
};

export const scrollAreaDefaults: { size: ScrollAreaSize; scrollbars: ScrollAreaScrollbars } = {
  size: '1',
  scrollbars: 'both',
};
