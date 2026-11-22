'use client';

import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup } from '@base-ui/react/toggle-group';
import * as React from 'react';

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
 * Base UI's ToggleGroup with the parts, props and look of Radix Themes'
 * SegmentedControl: one item is selected, and pressing it again keeps it so.
 * The root holds the value and tells the items, which are radios to assistive
 * technology, as Radix's are. See docs/decisions/0022-segmented-control.md.
 */

interface SegmentedControlContextValue {
  value: string | undefined;
}

const SegmentedControlContext = React.createContext<SegmentedControlContextValue | null>(null);

const noValue: readonly never[] = [];

// Root

const rootPropDefs = { ...segmentedControlRootPropDefs, ...marginPropDefs };

type SegmentedControlRootOwnProps<Value extends string> = MarginProps & {
  /** The selected item's `value`. The controlled counterpart of `defaultValue`. */
  value?: Value | undefined;
  /** The item selected at first, when `value` isn't controlled. */
  defaultValue?: Value | undefined;
  /** Called with the newly selected item's `value`; never with none. */
  onValueChange?:
    ((value: Value, eventDetails: ToggleGroup.ChangeEventDetails) => void) | undefined;
  /** `1` to `3`, responsive: 24px, 32px or 40px tall. `2` by default. */
  size?: Responsive<SegmentedControlSize> | undefined;
  /** `surface` (the default) or `classic`, which lifts the selected item with a shadow. */
  variant?: SegmentedControlVariant | undefined;
  /** Corner radius for this control only; defaults to the Theme's. */
  radius?: ThemeRadius | undefined;
};

export interface SegmentedControlRootProps<Value extends string = string>
  extends
    Omit<
      ToggleGroup.Props<Value>,
      keyof SegmentedControlRootOwnProps<Value> | 'multiple' | 'orientation'
    >,
    SegmentedControlRootOwnProps<Value> {}

/**
 * A row of mutually exclusive segments, one of them selected: Base UI's
 * ToggleGroup, a `div` with `role="group"`, one tab stop with arrow keys
 * between the items. Up to ten `SegmentedControl.Item`s. Label it with
 * `aria-label` or `aria-labelledby`.
 */
export function SegmentedControlRoot<Value extends string = string>(
  props: SegmentedControlRootProps<Value>,
): React.ReactElement {
  const {
    className,
    style,
    children,
    value: valueProp,
    defaultValue,
    onValueChange,
    size = segmentedControlDefaults.size,
    variant = segmentedControlDefaults.variant,
    radius,
    onFocus,
    ...rest
  } = props;

  // Radix keeps the value itself, so pressing the selected item can't clear it.
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
  const value = valueProp ?? uncontrolledValue;
  const groupValue = React.useMemo(() => (value === undefined ? noValue : [value]), [value]);

  function handleValueChange(next: Value[], eventDetails: ToggleGroup.ChangeEventDetails) {
    const [selected] = next;
    if (selected === undefined) {
      eventDetails.cancel();
      return;
    }
    onValueChange?.(selected, eventDetails);
    if (eventDetails.isCanceled) return;
    setUncontrolledValue(selected);
  }

  // Base UI's tab stop is the first item until the focus moves; Radix's is the
  // selected one, as for radios. Keyboard focus coming in from outside goes to
  // the selected item; a click focuses the item clicked.
  function handleFocus(event: Parameters<NonNullable<typeof onFocus>>[0]) {
    onFocus?.(event);
    if (event.baseUIHandlerPrevented) return;
    const root = event.currentTarget;
    if (root.contains(event.relatedTarget) || !event.target.matches(':focus-visible')) return;
    const selected = root.querySelector<HTMLElement>(':scope > [data-pressed]');
    if (selected && selected !== event.target) selected.focus();
  }

  const own = extractProps(
    { ...rest, size, className: undefined, style: undefined, 'data-radius': radius },
    rootPropDefs,
    classNames('st-SegmentedControlRoot', `st-variant-${variant}`),
  );
  const context = React.useMemo(() => ({ value }), [value]);

  return (
    <SegmentedControlContext.Provider value={context}>
      <ToggleGroup<Value>
        {...own}
        value={groupValue}
        onValueChange={handleValueChange}
        onFocus={handleFocus}
        className={mergeClassName(own.className, className)}
        style={mergeStyle(own.style, style)}
      >
        {children}
        <div className="st-SegmentedControlIndicator" />
      </ToggleGroup>
    </SegmentedControlContext.Provider>
  );
}

// Item

type SegmentedControlItemOwnProps = {
  /** Identifies the item: the root's value while the item is selected. */
  value: string;
};

export interface SegmentedControlItemProps
  extends
    Omit<
      Toggle.Props,
      | keyof SegmentedControlItemOwnProps
      | 'pressed'
      | 'defaultPressed'
      | 'onPressedChange'
      | 'disabled'
    >,
    SegmentedControlItemOwnProps {}

/**
 * A segment of a `SegmentedControl.Root`: Base UI's Toggle, a `button` with
 * `role="radio"`, checked while selected. Its children are the label: text,
 * an icon, or both. Items can't be disabled one by one; disable the root.
 */
export function SegmentedControlItem(props: SegmentedControlItemProps): React.ReactElement {
  const { value, className, children, ...rest } = props;
  const context = React.useContext(SegmentedControlContext);
  if (!context) throw new Error('SegmentedControl.Item must be inside a SegmentedControl.Root.');
  return (
    <Toggle
      // As in Radix's single ToggleGroup: a radio rather than a pressed button.
      role="radio"
      aria-checked={context.value === value}
      aria-pressed={undefined}
      {...rest}
      value={value}
      className={mergeClassName('st-SegmentedControlItem', className)}
    >
      <span className="st-SegmentedControlItemSeparator" />
      <span className="st-SegmentedControlItemLabel">
        <span className="st-SegmentedControlItemLabelActive">{children}</span>
        <span className="st-SegmentedControlItemLabelInactive" aria-hidden>
          {children}
        </span>
      </span>
    </Toggle>
  );
}
