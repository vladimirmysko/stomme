import type { PropDef } from '../../props/prop-def';

export const boxDisplays = ['none', 'inline', 'inline-block', 'block', 'contents'] as const;
export type BoxDisplay = (typeof boxDisplays)[number];

export const boxPropDefs: { display: PropDef<BoxDisplay, false> } = {
  display: { className: 'display', properties: ['display'], values: boxDisplays, arbitrary: false },
};
