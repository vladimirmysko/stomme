'use client';

import { CheckboxGroup as UICheckboxGroup } from '@ui-sdk/react/checkbox';
import * as React from 'react';

import type { AccentColor } from '../../colors';
import { classNames } from '../../helpers/class-names';
import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import { BaseCheckbox, type BaseCheckboxProps } from '../base-checkbox/base-checkbox';
import {
  checkboxDefaults,
  type CheckboxSize,
  type CheckboxVariant,
} from '../base-checkbox/base-checkbox.props';
import { Text } from '../text/text';

/*
 * ui-sdk's CheckboxGroup with the parts, props and look of Radix Themes'.
 * The root's look reaches the items through context, as in Radix; the group is
 * a client component anyway. See docs/decisions/0019-checkbox.md.
 */

interface CheckboxGroupContextValue {
  size: Responsive<CheckboxSize>;
  variant: CheckboxVariant;
  color: AccentColor | undefined;
  highContrast: boolean | undefined;
  name: string | undefined;
}

const CheckboxGroupContext = React.createContext<CheckboxGroupContextValue | null>(null);

function useCheckboxGroupContext(part: string): CheckboxGroupContextValue {
  const context = React.useContext(CheckboxGroupContext);
  if (!context) throw new Error(`${part} must be inside a CheckboxGroup.Root.`);
  return context;
}

// Root

type CheckboxGroupRootOwnProps = MarginProps & {
  /** `1` to `3`, responsive: the size of every checkbox and its label. `2` by default. */
  size?: Responsive<CheckboxSize> | undefined;
  /** The variant of every checkbox: `surface` by default. */
  variant?: CheckboxVariant | undefined;
  /** An accent colour for the checkboxes. */
  color?: AccentColor | undefined;
  /** A darker fill and check mark, for more contrast with the background. */
  highContrast?: boolean | undefined;
  /**
   * The `name` of every checkbox in a form: each ticked one submits its
   * `value` under it. Inside a `Field.Root`, the field's `name` wins.
   */
  name?: string | undefined;
};

export interface CheckboxGroupRootProps
  extends
    Omit<React.ComponentProps<typeof UICheckboxGroup>, keyof CheckboxGroupRootOwnProps>,
    CheckboxGroupRootOwnProps {}

/**
 * A set of checkboxes that share one value, the `value`s of the ticked ones:
 * a column of `CheckboxGroup.Item`s. ui-sdk's CheckboxGroup, a `div` with
 * `role="group"`; label it with `aria-labelledby` or a `Field.Label`.
 */
export function CheckboxGroupRoot(props: CheckboxGroupRootProps): React.ReactElement {
  const {
    className,
    style,
    size = checkboxDefaults.size,
    variant = checkboxDefaults.variant,
    color,
    highContrast,
    name,
    ...rest
  } = props;
  const own = extractProps(
    { ...rest, className: undefined, style: undefined },
    marginPropDefs,
    'st-CheckboxGroupRoot',
  );
  const context = React.useMemo(
    () => ({ size, variant, color, highContrast, name }),
    [size, variant, color, highContrast, name],
  );
  return (
    <CheckboxGroupContext.Provider value={context}>
      <UICheckboxGroup
        {...own}
        className={mergeClassName(own.className, className)}
        style={mergeStyle(own.style, style)}
      />
    </CheckboxGroupContext.Provider>
  );
}

// Item

/** Props the root sets for every item, or that the group decides. */
type GroupControlledProps =
  | 'size'
  | 'variant'
  | 'color'
  | 'highContrast'
  | 'name'
  | 'checked'
  | 'defaultChecked'
  | 'onCheckedChange';

type CheckboxGroupItemBaseProps = Omit<
  BaseCheckboxProps,
  GroupControlledProps | 'value' | 'parent' | 'className' | 'style'
> & {
  /** The label. Without it, the item is the checkbox alone, to lay out yourself. */
  children?: React.ReactNode;
  /** Classes for the label, or for the checkbox when there is no label. */
  className?: string | undefined;
  /** Styles for the label, or for the checkbox when there is no label. */
  style?: React.CSSProperties | undefined;
};

type CheckboxGroupItemValueProps =
  | {
      /** Identifies the item: the group's value holds it while the item is ticked. */
      value: string;
      parent?: false | undefined;
    }
  | {
      value?: string | undefined;
      /**
       * Ticks or unticks every item at once, and shows a dash while only some
       * are ticked. Needs the group's `allValues`.
       */
      parent: true;
    };

export type CheckboxGroupItemProps = CheckboxGroupItemBaseProps & CheckboxGroupItemValueProps;

/**
 * A checkbox in a `CheckboxGroup.Root`, with its label: a Text rendered as a
 * `label`, sized like the checkbox. `ref`, `render` and the checkbox props go
 * to the checkbox; `className`, `style` and the margins go to the label.
 */
export function CheckboxGroupItem(props: CheckboxGroupItemProps): React.ReactElement {
  const { children, className, style, ...checkboxProps } = props;
  const { size, variant, color, highContrast, name } =
    useCheckboxGroupContext('CheckboxGroup.Item');
  const labelId = React.useId();
  const groupProps = { size, variant, color, highContrast, name };

  // As in Radix: without a label, the checkbox alone.
  if (!children) {
    return (
      <BaseCheckbox
        {...checkboxProps}
        {...groupProps}
        className={className}
        style={style}
        componentClassName="st-CheckboxGroupItemCheckbox"
      />
    );
  }

  const { m, mx, my, mt, mr, mb, ml, ...rest } = checkboxProps;
  return (
    <Text
      render={<label />}
      id={labelId}
      size={size}
      m={m}
      mx={mx}
      my={my}
      mt={mt}
      mr={mr}
      mb={mb}
      ml={ml}
      className={classNames('st-CheckboxGroupItem', className)}
      style={style}
    >
      <BaseCheckbox
        // Named by its own label even in a Field.Root, whose label names the group.
        aria-labelledby={labelId}
        {...rest}
        {...groupProps}
        componentClassName="st-CheckboxGroupItemCheckbox"
      />
      <span className="st-CheckboxGroupItemInner">{children}</span>
    </Text>
  );
}
