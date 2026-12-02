import type { PropDef } from '../../props/prop-def';
import { popperPositioningDefaults } from '../base-popper/base-popper';

export const hoverCardSizes = ['1', '2', '3'] as const;
export type HoverCardSize = (typeof hoverCardSizes)[number];

/** Radix Themes' padding and corner radius of each size. */
const sizeStyles: Record<HoverCardSize, { padding: string; radius: string }> = {
  '1': { padding: 'var(--space-3)', radius: 'var(--radius-4)' },
  '2': { padding: 'var(--space-4)', radius: 'var(--radius-4)' },
  '3': { padding: 'var(--space-5)', radius: 'var(--radius-5)' },
};

export const hoverCardPopupPropDefs: { size: PropDef<HoverCardSize, false> } = {
  /**
   * Padding and corner radius, as custom properties hover-card.css reads.
   * `--hover-card-content-padding` is Radix's name, for content that bleeds to
   * the card's edges.
   */
  size: {
    className: 'size',
    properties: [],
    values: hoverCardSizes,
    arbitrary: false,
    scope: '.st-HoverCardPopup',
    rules: (size) => ({
      '&': {
        '--hover-card-content-padding': sizeStyles[size].padding,
        '--hover-card-content-border-radius': sizeStyles[size].radius,
      },
    }),
  },
};

/** Radix Themes' defaults, where they differ from Base UI's. */
export const hoverCardDefaults: {
  size: HoverCardSize;
  align: 'start';
  sideOffset: number;
  collisionPadding: number;
  delay: number;
  closeDelay: number;
} = {
  size: '2',
  ...popperPositioningDefaults,
  delay: 200,
  closeDelay: 150,
};
