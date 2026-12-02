import type { PropDef } from '../../props/prop-def';
import { popperPositioningDefaults } from '../base-popper/base-popper';

export const popoverSizes = ['1', '2', '3', '4'] as const;
export type PopoverSize = (typeof popoverSizes)[number];

/** Radix Themes' padding and corner radius of each size. */
const sizeStyles: Record<PopoverSize, { padding: string; radius: string }> = {
  '1': { padding: 'var(--space-3)', radius: 'var(--radius-4)' },
  '2': { padding: 'var(--space-4)', radius: 'var(--radius-4)' },
  '3': { padding: 'var(--space-5)', radius: 'var(--radius-5)' },
  '4': { padding: 'var(--space-6)', radius: 'var(--radius-5)' },
};

export const popoverPopupPropDefs: { size: PropDef<PopoverSize, false> } = {
  /**
   * Padding and corner radius, as custom properties popover.css reads.
   * `--popover-content-padding` is Radix's name, for content that bleeds to
   * the popover's edges.
   */
  size: {
    className: 'size',
    properties: [],
    values: popoverSizes,
    arbitrary: false,
    scope: '.st-PopoverPopup',
    rules: (size) => ({
      '&': {
        '--popover-content-padding': sizeStyles[size].padding,
        '--popover-content-border-radius': sizeStyles[size].radius,
      },
    }),
  },
};

/** Radix Themes' defaults, where they differ from Base UI's. */
export const popoverDefaults: {
  size: PopoverSize;
  align: 'start';
  sideOffset: number;
  collisionPadding: number;
} = {
  size: '2',
  ...popperPositioningDefaults,
};
