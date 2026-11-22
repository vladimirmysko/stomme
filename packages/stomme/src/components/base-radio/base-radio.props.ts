import type { PropDef } from '../../props/prop-def';

/*
 * What Radio and RadioGroup share, as in Radix Themes' BaseRadio: the sizes
 * and variants of the circle itself.
 */

export const radioSizes = ['1', '2', '3'] as const;
export type RadioSize = (typeof radioSizes)[number];

export const radioVariants = ['classic', 'surface', 'soft'] as const;
export type RadioVariant = (typeof radioVariants)[number];

/** Radix Themes' radio sizes: 14px, 16px and 20px at 100% scaling. */
const sizeStyles: Record<RadioSize, string> = {
  '1': 'calc(var(--space-4) * 0.875)',
  '2': 'var(--space-4)',
  '3': 'calc(var(--space-4) * 1.25)',
};

export const baseRadioPropDefs: { size: PropDef<RadioSize, false> } = {
  /** `1` to `3`: a 14px, 16px or 20px circle. */
  size: {
    className: 'size',
    properties: [],
    values: radioSizes,
    arbitrary: false,
    scope: '.st-BaseRadio',
    rules: (size) => ({ '&': { '--radio-size': sizeStyles[size] } }),
  },
};

export const radioDefaults: { size: RadioSize; variant: RadioVariant } = {
  size: '2',
  variant: 'surface',
};
