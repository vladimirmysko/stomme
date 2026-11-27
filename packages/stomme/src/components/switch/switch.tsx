'use client';

import { Switch as UISwitch, SwitchThumb } from '@ui-sdk/react/switch';
import type * as React from 'react';

import type { AccentColor } from '../../colors';
import { classNames } from '../../helpers/class-names';
import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { ThemeRadius } from '../theme/theme.props';
import {
  switchDefaults,
  switchPropDefs,
  type SwitchSize,
  type SwitchVariant,
} from './switch.props';

const propDefs = { ...switchPropDefs, ...marginPropDefs };

export type SwitchOwnProps = MarginProps & {
  /** An `HTMLElement`, since `render` may swap the `button` for another element. */
  ref?: React.Ref<HTMLElement> | undefined;
  /** `1` to `3`, responsive: 16px, 20px or 24px tall. `2` by default. */
  size?: Responsive<SwitchSize> | undefined;
  /** `surface` by default. */
  variant?: SwitchVariant | undefined;
  /** An accent colour for this switch only. */
  color?: AccentColor | undefined;
  /** A darker track when on, for more contrast with the background. */
  highContrast?: boolean | undefined;
  /** Corner radius for this switch only; defaults to the Theme's. */
  radius?: ThemeRadius | undefined;
};

export interface SwitchProps
  extends
    Omit<React.ComponentProps<typeof UISwitch>, keyof SwitchOwnProps | 'children'>,
    SwitchOwnProps {}

/**
 * A switch: ui-sdk's Switch with the props and look of Radix Themes'. The
 * track is the root's `::before`, the thumb slides along it. `ref`, `render`
 * and every other prop go to the root, a `button` with `role="switch"`; ui-sdk
 * renders a hidden `input` beside it for forms. Label it by wrapping it in a
 * `label` (a Text rendered as one lines it up with the text), with
 * `aria-label`, or with a `Field.Label`.
 */
export function Switch(props: SwitchProps): React.ReactElement {
  const {
    className,
    style,
    size = switchDefaults.size,
    variant = switchDefaults.variant,
    color,
    highContrast,
    radius,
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
    classNames('st-SwitchRoot', `st-variant-${variant}`, highContrast && 'st-high-contrast'),
  );
  const { ref, ...switchProps } = own;
  return (
    <UISwitch
      {...switchProps}
      // ui-sdk types it for a `button`; through `render` it may be another element.
      ref={ref as React.Ref<HTMLButtonElement> | undefined}
      className={mergeClassName(own.className, className)}
      style={mergeStyle(own.style, style)}
    >
      <SwitchThumb className="st-SwitchThumb" />
    </UISwitch>
  );
}
