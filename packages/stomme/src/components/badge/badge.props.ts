import type { PropDef } from '../../props/prop-def';

export const badgeSizes = ['1', '2', '3'] as const;
export type BadgeSize = (typeof badgeSizes)[number];

export const badgeVariants = ['solid', 'soft', 'surface', 'outline'] as const;
export type BadgeVariant = (typeof badgeVariants)[number];

interface BadgeSizeStyle {
  /** Step of the type scale for the font size, line height and letter spacing. */
  text: string;
  padding: string;
  gap: string;
  radius: string;
}

/** Radix Themes' Badge sizes, unchanged. */
const sizeStyles: Record<BadgeSize, BadgeSizeStyle> = {
  '1': {
    text: '1',
    padding: 'calc(var(--space-1) * 0.5) calc(var(--space-1) * 1.5)',
    gap: 'calc(var(--space-1) * 1.5)',
    radius: '1',
  },
  '2': {
    text: '1',
    padding: 'var(--space-1) var(--space-2)',
    gap: 'calc(var(--space-1) * 1.5)',
    radius: '2',
  },
  '3': {
    text: '2',
    padding: 'var(--space-1) calc(var(--space-2) * 1.25)',
    gap: 'var(--space-2)',
    radius: '2',
  },
};

export const badgePropDefs: { size: PropDef<BadgeSize, false> } = {
  size: {
    className: 'size',
    properties: [],
    values: badgeSizes,
    arbitrary: false,
    scope: '.st-Badge',
    rules: (size) => {
      const style = sizeStyles[size];
      return {
        '&': {
          'font-size': `var(--font-size-${style.text})`,
          'line-height': `var(--line-height-${style.text})`,
          'letter-spacing': `var(--letter-spacing-${style.text})`,
          padding: style.padding,
          gap: style.gap,
          'border-radius': `max(var(--radius-${style.radius}), var(--radius-full))`,
        },
      };
    },
  },
};

export const badgeDefaults: { size: BadgeSize; variant: BadgeVariant } = {
  size: '1',
  variant: 'soft',
};
