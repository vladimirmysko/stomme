import type { PropDef } from '../../props/prop-def';

export const spinnerSizes = ['1', '2', '3'] as const;
export type SpinnerSize = (typeof spinnerSizes)[number];

const spinnerDimensions: Record<SpinnerSize, string> = {
  '1': 'var(--space-3)',
  '2': 'var(--space-4)',
  '3': 'calc(1.25 * var(--space-4))',
};

export const spinnerPropDefs: { size: PropDef<SpinnerSize, false> } = {
  /** 12px, 16px or 20px at 100% scaling. */
  size: {
    className: 'size',
    properties: [],
    values: spinnerSizes,
    arbitrary: false,
    scope: '.st-Spinner',
    rules: (size) => ({
      '&': { width: spinnerDimensions[size], height: spinnerDimensions[size] },
    }),
  },
};

export const spinnerDefaults: { size: SpinnerSize } = { size: '2' };
