import type { PropDef } from '../../props/prop-def';

export const cardSizes = ['1', '2', '3', '4', '5'] as const;
export type CardSize = (typeof cardSizes)[number];

export const cardVariants = ['surface', 'classic', 'soft', 'ghost'] as const;
export type CardVariant = (typeof cardVariants)[number];

/** Radix Themes' Card sizes, unchanged: the padding and the corner radius. */
const sizeStyles: Record<CardSize, { padding: string; radius: string }> = {
  '1': { padding: '3', radius: '4' },
  '2': { padding: '4', radius: '4' },
  '3': { padding: '5', radius: '5' },
  '4': { padding: '6', radius: '5' },
  '5': { padding: '8', radius: '6' },
};

export const cardPropDefs: { size: PropDef<CardSize, false> } = {
  /** Sets `--card-padding` and `--card-border-radius`, which card.css passes to the BaseCard. */
  size: {
    className: 'size',
    properties: [],
    values: cardSizes,
    arbitrary: false,
    scope: '.st-Card',
    rules: (size) => {
      const style = sizeStyles[size];
      return {
        '&': {
          '--card-padding': `var(--space-${style.padding})`,
          '--card-border-radius': `var(--radius-${style.radius})`,
        },
      };
    },
  },
};

export const cardDefaults: { size: CardSize; variant: CardVariant } = {
  size: '1',
  variant: 'surface',
};
