import type { PropDef } from '../../props/prop-def';

export const segmentedControlSizes = ['1', '2', '3'] as const;
export type SegmentedControlSize = (typeof segmentedControlSizes)[number];

export const segmentedControlVariants = ['surface', 'classic'] as const;
export type SegmentedControlVariant = (typeof segmentedControlVariants)[number];

interface SegmentedControlSizeStyle {
  /** Space step for the height. */
  height: string;
  /** Step of the type scale for the font size and letter spacing. */
  text: string;
  paddingInline: string;
  gap: string;
  radius: string;
}

/** Radix Themes' SegmentedControl sizes, unchanged: 24px, 32px or 40px tall. */
const sizeStyles: Record<SegmentedControlSize, SegmentedControlSizeStyle> = {
  '1': { height: '5', text: '1', paddingInline: '3', gap: '1', radius: '2' },
  '2': { height: '6', text: '2', paddingInline: '4', gap: '2', radius: '2' },
  '3': { height: '7', text: '3', paddingInline: '4', gap: '3', radius: '3' },
};

export const segmentedControlRootPropDefs: { size: PropDef<SegmentedControlSize, false> } = {
  /** Height, text, padding and corner radius. The labels read the variables. */
  size: {
    className: 'size',
    properties: [],
    values: segmentedControlSizes,
    arbitrary: false,
    scope: '.st-SegmentedControlRoot',
    rules: (size) => {
      const style = sizeStyles[size];
      return {
        '&': {
          height: `var(--space-${style.height})`,
          'font-size': `var(--font-size-${style.text})`,
          'letter-spacing': `var(--letter-spacing-${style.text})`,
          '--segmented-control-border-radius': `max(var(--radius-${style.radius}), var(--radius-full))`,
          '--segmented-control-item-padding-inline': `var(--space-${style.paddingInline})`,
          '--segmented-control-item-gap': `var(--space-${style.gap})`,
        },
      };
    },
  },
};

export const segmentedControlDefaults: {
  size: SegmentedControlSize;
  variant: SegmentedControlVariant;
} = {
  size: '2',
  variant: 'surface',
};
