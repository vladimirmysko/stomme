import type { PropDef } from '../../props/prop-def';

export const sliderSizes = ['1', '2', '3'] as const;
export type SliderSize = (typeof sliderSizes)[number];

export const sliderVariants = ['classic', 'surface', 'soft'] as const;
export type SliderVariant = (typeof sliderVariants)[number];

/** Radix Themes' slider tracks: 6px, 8px and 10px thick at 100% scaling. */
const trackSizes: Record<SliderSize, string> = {
  '1': 'calc(var(--space-2) * 0.75)',
  '2': 'var(--space-2)',
  '3': 'calc(var(--space-2) * 1.25)',
};

export const sliderPropDefs: { size: PropDef<SliderSize, false> } = {
  /** `1` to `3`: the track's thickness; the thumb and corner radius follow from it in slider.css. */
  size: {
    className: 'size',
    properties: [],
    values: sliderSizes,
    arbitrary: false,
    scope: '.st-SliderRoot',
    rules: (size) => ({ '&': { '--slider-track-size': trackSizes[size] } }),
  },
};

export const sliderDefaults: { size: SliderSize; variant: SliderVariant } = {
  size: '2',
  variant: 'surface',
};
