'use client';

import {
  SegmentedControl as UISegmentedControl,
  SegmentedControlItem as UISegmentedControlItem,
} from '@ui-sdk/react/segmented-control';
import type * as React from 'react';

import { classNames } from '../../helpers/class-names';
import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { ThemeRadius } from '../theme/theme.props';
import {
  segmentedControlDefaults,
  segmentedControlRootPropDefs,
  type SegmentedControlSize,
  type SegmentedControlVariant,
} from './segmented-control.props';

/*
 * ui-sdk's SegmentedControl with the parts, props and look of Radix Themes':
 * a radio group whose radios are buttons, so one item is always selected once
 * one is. The indicator is Radix's, placed by CSS from the selected item's
 * position, so server HTML shows it before hydration. See
 * docs/decisions/0022-segmented-control.md.
 */

// Root

const rootPropDefs = { ...segmentedControlRootPropDefs, ...marginPropDefs };

type SegmentedControlRootOwnProps = MarginProps & {
  /** `1` to `3`, responsive: 24px, 32px or 40px tall. `2` by default. */
  size?: Responsive<SegmentedControlSize> | undefined;
  /** `surface` (the default) or `classic`, which lifts the selected item with a shadow. */
  variant?: SegmentedControlVariant | undefined;
  /** Corner radius for this control only; defaults to the Theme's. */
  radius?: ThemeRadius | undefined;
  /** The items; not a function of state, since the indicator follows them. */
  children?: React.ReactNode;
};

export interface SegmentedControlRootProps<Value extends string = string>
  extends
    Omit<
      React.ComponentProps<typeof UISegmentedControl<Value>>,
      keyof SegmentedControlRootOwnProps | 'orientation'
    >,
    SegmentedControlRootOwnProps {}

/**
 * A row of mutually exclusive segments, one of them selected: ui-sdk's
 * SegmentedControl, a `div` with `role="radiogroup"`, one tab stop (the
 * selected item) with arrow keys between the items, which select as they
 * move. With a `name`, a form submits the value. Up to ten
 * `SegmentedControl.Item`s. Label it with `aria-label` or `aria-labelledby`.
 */
export function SegmentedControlRoot<Value extends string = string>(
  props: SegmentedControlRootProps<Value>,
): React.ReactElement {
  const {
    className,
    style,
    children,
    size = segmentedControlDefaults.size,
    variant = segmentedControlDefaults.variant,
    radius,
    ...rest
  } = props;
  const own = extractProps(
    { ...rest, size, className: undefined, style: undefined, 'data-radius': radius },
    rootPropDefs,
    classNames('st-SegmentedControlRoot', `st-variant-${variant}`),
  );
  return (
    <UISegmentedControl<Value>
      {...own}
      className={mergeClassName(own.className, className)}
      style={mergeStyle(own.style, style)}
    >
      {children}
      <div className="st-SegmentedControlIndicator" />
    </UISegmentedControl>
  );
}

// Item

export interface SegmentedControlItemProps extends Omit<
  React.ComponentProps<typeof UISegmentedControlItem>,
  'disabled' | 'children'
> {
  /** The label: text, an icon, or both. Rendered twice, so not a function of state. */
  children?: React.ReactNode;
}

/**
 * A segment of a `SegmentedControl.Root`: ui-sdk's item, a `button` with
 * `role="radio"`, checked while selected. Its children are the label: text,
 * an icon, or both. Items can't be disabled one by one, as in Radix; disable
 * the root.
 */
export function SegmentedControlItem(props: SegmentedControlItemProps): React.ReactElement {
  const { className, children, ...rest } = props;
  return (
    <UISegmentedControlItem
      {...rest}
      className={mergeClassName('st-SegmentedControlItem', className)}
    >
      <span className="st-SegmentedControlItemSeparator" />
      <span className="st-SegmentedControlItemLabel">
        <span className="st-SegmentedControlItemLabelActive">{children}</span>
        <span className="st-SegmentedControlItemLabelInactive" aria-hidden>
          {children}
        </span>
      </span>
    </UISegmentedControlItem>
  );
}
