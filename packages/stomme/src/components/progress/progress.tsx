'use client';

import { Progress as BaseUIProgress } from '@base-ui/react/progress';
import type * as React from 'react';

import type { AccentColor } from '../../colors';
import { classNames } from '../../helpers/class-names';
import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { ThemeRadius } from '../theme/theme.props';
import {
  progressDefaults,
  progressPropDefs,
  type ProgressSize,
  type ProgressVariant,
} from './progress.props';

const propDefs = { ...progressPropDefs, ...marginPropDefs };

export type ProgressOwnProps = MarginProps & {
  /**
   * The current value, between `min` and `max`. Without one (or with `null`)
   * the bar is indeterminate: it fills up over `duration`, then pulses.
   */
  value?: number | null | undefined;
  /** `1` to `3`, responsive: 4px, 6px or 8px tall. `2` by default. */
  size?: Responsive<ProgressSize> | undefined;
  /** `surface` by default. */
  variant?: ProgressVariant | undefined;
  /** An accent colour for this bar only. */
  color?: AccentColor | undefined;
  /** A darker fill, for more contrast with the background. */
  highContrast?: boolean | undefined;
  /** Corner radius for this bar only; defaults to the Theme's. */
  radius?: ThemeRadius | undefined;
  /**
   * How long an indeterminate bar takes to fill up, before it starts to pulse:
   * a guess at how long the task will take. `5s` by default.
   */
  duration?: `${number}s` | `${number}ms` | undefined;
};

export interface ProgressProps
  extends Omit<BaseUIProgress.Root.Props, keyof ProgressOwnProps | 'children'>, ProgressOwnProps {}

/**
 * A progress bar: Base UI's Progress with the props and look of Radix Themes'.
 * `ref`, `render` and every other prop go to the root, a `div` with
 * `role="progressbar"`; name it with `aria-label` or `aria-labelledby`. It
 * grows to fill a flex row.
 */
export function Progress(props: ProgressProps): React.ReactElement {
  const {
    className,
    style,
    value = null,
    size = progressDefaults.size,
    variant = progressDefaults.variant,
    color,
    highContrast,
    radius,
    duration,
    ...rest
  } = props;
  const own = extractProps(
    {
      ...rest,
      size,
      className: undefined,
      style:
        value === null && duration !== undefined
          ? ({ '--progress-duration': duration } as React.CSSProperties)
          : undefined,
      'data-accent-color': color,
      'data-radius': radius,
    },
    propDefs,
    classNames('st-ProgressRoot', `st-variant-${variant}`, highContrast && 'st-high-contrast'),
  );
  return (
    <BaseUIProgress.Root
      {...own}
      value={value}
      className={mergeClassName(own.className, className)}
      style={mergeStyle(own.style, style)}
    >
      <BaseUIProgress.Indicator className="st-ProgressIndicator" />
    </BaseUIProgress.Root>
  );
}
