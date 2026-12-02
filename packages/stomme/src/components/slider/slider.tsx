'use client';

import { Slider as BaseUISlider } from '@base-ui/react/slider';
import type * as React from 'react';

import type { AccentColor } from '../../colors';
import { classNames } from '../../helpers/class-names';
import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { ThemeRadius } from '../theme/theme.props';
import {
  sliderDefaults,
  sliderPropDefs,
  type SliderSize,
  type SliderVariant,
} from './slider.props';

const propDefs = { ...sliderPropDefs, ...marginPropDefs };

type ThumbProps = BaseUISlider.Thumb.Props;

export type SliderOwnProps = MarginProps & {
  /** `1` to `3`, responsive: a 6px, 8px or 10px track. `2` by default. */
  size?: Responsive<SliderSize> | undefined;
  /** `surface` by default. */
  variant?: SliderVariant | undefined;
  /** An accent colour for this slider only. */
  color?: AccentColor | undefined;
  /** A darker range, for more contrast with the background. */
  highContrast?: boolean | undefined;
  /** Corner radius for this slider only; defaults to the Theme's. */
  radius?: ThemeRadius | undefined;
  /** Names the root and every thumb. For a range, `getAriaLabel` can name each thumb. */
  'aria-label'?: string | undefined;
  /** Given to every thumb, as in Radix Themes. */
  tabIndex?: ThumbProps['tabIndex'];
  /** The name of each thumb, by its index; for a range slider. */
  getAriaLabel?: ThumbProps['getAriaLabel'];
  /** What screen readers announce for each thumb's value. */
  getAriaValueText?: ThumbProps['getAriaValueText'];
};

export type SliderProps<Value extends number | readonly number[] = number | readonly number[]> =
  Omit<BaseUISlider.Root.Props<Value>, keyof SliderOwnProps | 'children'> &
    SliderOwnProps & { ref?: React.Ref<HTMLDivElement> | undefined };

/**
 * A slider: Base UI's Slider with the props and look of Radix Themes'. One
 * thumb per value: a number gives one, an array a range with one per entry.
 * As in Radix, the thumbs stay within the track (Base UI's `thumbAlignment`
 * `edge`). `ref`, `render` and every other prop go to the root, a `div` with
 * `role="group"`; each thumb holds an `input type="range"`. Name it with
 * `aria-label`, `aria-labelledby` or a `Field.Label`. It grows to fill a flex
 * row; a vertical slider grows to its container's height.
 */
export function Slider<Value extends number | readonly number[]>(
  props: SliderProps<Value>,
): React.ReactElement {
  const {
    className,
    style,
    size = sliderDefaults.size,
    variant = sliderDefaults.variant,
    color,
    highContrast,
    radius,
    thumbAlignment = 'edge',
    'aria-label': ariaLabel,
    tabIndex,
    getAriaLabel,
    getAriaValueText,
    ...rest
  } = props;
  const own = extractProps(
    {
      ...rest,
      size,
      className: undefined,
      style: undefined,
      'data-accent-color': color,
      'data-radius': radius,
    },
    propDefs,
    classNames('st-SliderRoot', `st-variant-${variant}`, highContrast && 'st-high-contrast'),
  );
  const values = rest.value ?? rest.defaultValue;
  const isRange = Array.isArray(values);
  const thumbCount = isRange ? values.length : 1;
  return (
    <BaseUISlider.Root
      {...own}
      aria-label={ariaLabel}
      thumbAlignment={thumbAlignment}
      className={mergeClassName(own.className, className)}
      style={mergeStyle(own.style, style)}
    >
      <BaseUISlider.Control className="st-SliderControl">
        <BaseUISlider.Track className="st-SliderTrack">
          <BaseUISlider.Indicator className="st-SliderRange" />
        </BaseUISlider.Track>
        {Array.from({ length: thumbCount }, (_, index) => (
          <BaseUISlider.Thumb
            key={index}
            className="st-SliderThumb"
            index={isRange ? index : undefined}
            aria-label={ariaLabel}
            tabIndex={tabIndex}
            getAriaLabel={getAriaLabel}
            getAriaValueText={getAriaValueText}
          />
        ))}
      </BaseUISlider.Control>
    </BaseUISlider.Root>
  );
}
