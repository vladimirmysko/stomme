import type { PropDef } from '../../props/prop-def';

export const switchSizes = ['1', '2', '3'] as const;
export type SwitchSize = (typeof switchSizes)[number];

export const switchVariants = ['classic', 'surface', 'soft'] as const;
export type SwitchVariant = (typeof switchVariants)[number];

interface SwitchSizeStyle {
  height: string;
  /** Step of the radius scale, rounded up to a pill by `--radius-thumb`. */
  radius: string;
}

/** Radix Themes' switch sizes: 16px, 20px and 24px tall at 100% scaling, 1.75 times as wide. */
const sizeStyles: Record<SwitchSize, SwitchSizeStyle> = {
  '1': { height: 'var(--space-4)', radius: '1' },
  '2': { height: 'calc(var(--space-5) * 5 / 6)', radius: '2' },
  '3': { height: 'var(--space-5)', radius: '2' },
};

export const switchPropDefs: { size: PropDef<SwitchSize, false> } = {
  /** `1` to `3`: the track's height and corner radius; the rest is derived in switch.css. */
  size: {
    className: 'size',
    properties: [],
    values: switchSizes,
    arbitrary: false,
    scope: '.st-SwitchRoot',
    rules: (size) => {
      const style = sizeStyles[size];
      return {
        '&': {
          '--switch-height': style.height,
          '--switch-border-radius': `max(var(--radius-${style.radius}), var(--radius-thumb))`,
        },
      };
    },
  },
};

export const switchDefaults: { size: SwitchSize; variant: SwitchVariant } = {
  size: '2',
  variant: 'surface',
};
