import type { PropDef } from '../../props/prop-def';

export const aspectRatioPropDefs: { ratio: PropDef<never, true> } = {
  /** Any width-to-height ratio, set through an inline custom property. */
  ratio: {
    className: 'ratio',
    properties: ['aspect-ratio'],
    values: [],
    arbitrary: true,
    scope: '.st-AspectRatio',
  },
};
