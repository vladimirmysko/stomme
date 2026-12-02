import type { PropDef } from '../../props/prop-def';

export const progressSizes = ['1', '2', '3'] as const;
export type ProgressSize = (typeof progressSizes)[number];

export const progressVariants = ['classic', 'surface', 'soft'] as const;
export type ProgressVariant = (typeof progressVariants)[number];

/** Radix Themes' progress sizes: 4px, 6px and 8px tall at 100% scaling. */
const progressHeights: Record<ProgressSize, string> = {
  '1': 'var(--space-1)',
  '2': 'calc(var(--space-2) * 0.75)',
  '3': 'var(--space-2)',
};

export const progressPropDefs: { size: PropDef<ProgressSize, false> } = {
  /** `1` to `3`: the bar's height; its corner radius follows from it in progress.css. */
  size: {
    className: 'size',
    properties: [],
    values: progressSizes,
    arbitrary: false,
    scope: '.st-ProgressRoot',
    rules: (size) => ({ '&': { '--progress-height': progressHeights[size] } }),
  },
};

export const progressDefaults: { size: ProgressSize; variant: ProgressVariant } = {
  size: '2',
  variant: 'surface',
};
