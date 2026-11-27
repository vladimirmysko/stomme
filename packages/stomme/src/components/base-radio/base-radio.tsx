'use client';

import { Radio as UIRadio } from '@ui-sdk/react/radio';
import type * as React from 'react';

import type { AccentColor } from '../../colors';
import { classNames } from '../../helpers/class-names';
import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import {
  baseRadioPropDefs,
  radioDefaults,
  type RadioSize,
  type RadioVariant,
} from './base-radio.props';

const propDefs = { ...baseRadioPropDefs, ...marginPropDefs };

export type BaseRadioOwnProps = MarginProps & {
  /** An `HTMLElement`, since `render` may swap the `button` for another element. */
  ref?: React.Ref<HTMLElement> | undefined;
  /** `1` to `3`, responsive: a 14px, 16px or 20px circle. `2` by default. */
  size?: Responsive<RadioSize> | undefined;
  /** `surface` by default. */
  variant?: RadioVariant | undefined;
  /** An accent colour for this radio only. */
  color?: AccentColor | undefined;
  /** A darker fill and dot, for more contrast with the background. */
  highContrast?: boolean | undefined;
};

export interface BaseRadioProps
  extends
    Omit<React.ComponentProps<typeof UIRadio>, keyof BaseRadioOwnProps | 'children'>,
    BaseRadioOwnProps {}

/**
 * Base UI's Radio with the look of Radix Themes' BaseRadio: the circle is the
 * root's `::before`, the dot its `::after`. Base UI supplies the behaviour,
 * the hidden `input` beside the root and the state attributes
 * (`data-checked`, `data-disabled`, …). It must be inside a radio group,
 * which holds the value.
 */
export function BaseRadio(
  props: BaseRadioProps & {
    /** The radio's own class, e.g. `st-Radio`. */
    componentClassName: string;
  },
): React.ReactElement {
  const {
    className,
    style,
    componentClassName,
    size = radioDefaults.size,
    variant = radioDefaults.variant,
    color,
    highContrast,
    ...rest
  } = props;
  const own = extractProps(
    { ...rest, size, className: undefined, style: undefined, 'data-accent-color': color },
    propDefs,
    classNames(
      'st-BaseRadio',
      componentClassName,
      `st-variant-${variant}`,
      highContrast && 'st-high-contrast',
    ),
  );
  const { ref, ...radioProps } = own;
  return (
    <UIRadio
      {...radioProps}
      // ui-sdk types it for a `button`; through `render` it may be another element.
      ref={ref as React.Ref<HTMLButtonElement> | undefined}
      className={mergeClassName(own.className, className)}
      style={mergeStyle(own.style, style)}
    />
  );
}
