import type { PropDef } from '../../props/prop-def';
import { alignmentToken } from '../../props/values';

export const flexDisplays = ['none', 'inline-flex', 'flex'] as const;
export const flexDirections = ['row', 'column', 'row-reverse', 'column-reverse'] as const;
export const flexAligns = ['start', 'center', 'end', 'baseline', 'stretch'] as const;
export const flexJustifies = ['start', 'center', 'end', 'between'] as const;
export const flexWraps = ['nowrap', 'wrap', 'wrap-reverse'] as const;

export type FlexDisplay = (typeof flexDisplays)[number];
export type FlexDirection = (typeof flexDirections)[number];
export type FlexAlign = (typeof flexAligns)[number];
export type FlexJustify = (typeof flexJustifies)[number];
export type FlexWrap = (typeof flexWraps)[number];

export const flexPropDefs: {
  display: PropDef<FlexDisplay, false>;
  direction: PropDef<FlexDirection, false>;
  align: PropDef<FlexAlign, false>;
  justify: PropDef<FlexJustify, false>;
  wrap: PropDef<FlexWrap, false>;
} = {
  display: {
    className: 'display',
    properties: ['display'],
    values: flexDisplays,
    arbitrary: false,
  },
  direction: {
    className: 'fd',
    properties: ['flex-direction'],
    values: flexDirections,
    arbitrary: false,
  },
  align: {
    className: 'ai',
    properties: ['align-items'],
    values: flexAligns,
    arbitrary: false,
    token: alignmentToken,
  },
  justify: {
    className: 'jc',
    properties: ['justify-content'],
    values: flexJustifies,
    arbitrary: false,
    token: alignmentToken,
  },
  wrap: { className: 'fw', properties: ['flex-wrap'], values: flexWraps, arbitrary: false },
};
