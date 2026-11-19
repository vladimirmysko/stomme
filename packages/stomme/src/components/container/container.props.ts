import type { PropDef } from '../../props/prop-def';

export const containerSizes = ['1', '2', '3', '4'] as const;
export const containerDisplays = ['none', 'initial'] as const;
export const containerAligns = ['left', 'center', 'right'] as const;

export type ContainerSize = (typeof containerSizes)[number];
export type ContainerDisplay = (typeof containerDisplays)[number];
export type ContainerAlign = (typeof containerAligns)[number];

const containerAlignments: Record<ContainerAlign, string> = {
  left: 'flex-start',
  center: 'center',
  right: 'flex-end',
};

export const containerPropDefs: {
  size: PropDef<ContainerSize, false>;
  display: PropDef<ContainerDisplay, false>;
  align: PropDef<ContainerAlign, false>;
} = {
  /** Max width of the content: `--container-1` to `--container-4`. */
  size: {
    className: 'size',
    properties: ['--container-width'],
    values: containerSizes,
    arbitrary: false,
    token: (value) => `var(--container-${value})`,
    scope: '.st-Container',
  },
  /** `initial` restores the Container's own display (flex), e.g. after `none` at a smaller breakpoint. */
  display: {
    className: 'display',
    properties: ['display'],
    values: containerDisplays,
    arbitrary: false,
    token: (value) => (value === 'initial' ? 'flex' : value),
    scope: '.st-Container',
  },
  /** Where the content sits when the Container is wider than its size. */
  align: {
    className: 'ai',
    properties: ['align-items'],
    values: containerAligns,
    arbitrary: false,
    token: (value) => containerAlignments[value],
  },
};

export const containerDefaults: { size: ContainerSize } = { size: '4' };
