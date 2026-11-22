import type { PropDef } from '../../props/prop-def';

export const separatorOrientations = ['horizontal', 'vertical'] as const;
export type SeparatorOrientation = (typeof separatorOrientations)[number];

export const separatorSizes = ['1', '2', '3', '4'] as const;
export type SeparatorSize = (typeof separatorSizes)[number];

/** Radix Themes' Separator lengths, unchanged: 16px, 32px, 64px or the whole container. */
const lengths: Record<SeparatorSize, string> = {
  '1': 'var(--space-4)',
  '2': 'var(--space-6)',
  '3': 'var(--space-9)',
  '4': '100%',
};

export const separatorPropDefs: {
  orientation: PropDef<SeparatorOrientation, false>;
  size: PropDef<SeparatorSize, false>;
} = {
  /** A 1px line across: as wide as the size and 1px tall, or the other way round. */
  orientation: {
    className: 'orientation',
    properties: [],
    values: separatorOrientations,
    arbitrary: false,
    scope: '.st-Separator',
    rules: (orientation) => ({
      '&':
        orientation === 'horizontal'
          ? { width: 'var(--separator-size)', height: '1px' }
          : { width: '1px', height: 'var(--separator-size)' },
    }),
  },
  /** The length of the line, which the orientation reads. */
  size: {
    className: 'size',
    properties: ['--separator-size'],
    values: separatorSizes,
    arbitrary: false,
    scope: '.st-Separator',
    token: (size) => lengths[size],
  },
};

export const separatorDefaults: {
  orientation: SeparatorOrientation;
  size: SeparatorSize;
  color: 'gray';
  decorative: boolean;
} = {
  orientation: 'horizontal',
  size: '1',
  color: 'gray',
  decorative: true,
};
