'use client';

import { RadioGroup as UIRadioGroup } from '@ui-sdk/react/radio';
import * as React from 'react';

import type { AccentColor } from '../../colors';
import { classNames } from '../../helpers/class-names';
import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import { BaseRadio, type BaseRadioProps } from '../base-radio/base-radio';
import { radioDefaults, type RadioSize, type RadioVariant } from '../base-radio/base-radio.props';
import { Text } from '../text/text';

/*
 * ui-sdk's RadioGroup with the parts, props and look of Radix Themes'. The
 * root's look reaches the items through context, as in Radix; the group is a
 * client component anyway. See docs/decisions/0020-radio.md.
 */

interface RadioGroupContextValue {
  size: Responsive<RadioSize>;
  variant: RadioVariant;
  color: AccentColor | undefined;
  highContrast: boolean | undefined;
}

const RadioGroupContext = React.createContext<RadioGroupContextValue | null>(null);

// Root

type RadioGroupRootOwnProps = MarginProps & {
  /** `1` to `3`, responsive: the size of every radio and its label. `2` by default. */
  size?: Responsive<RadioSize> | undefined;
  /** The variant of every radio: `surface` by default. */
  variant?: RadioVariant | undefined;
  /** An accent colour for the radios. */
  color?: AccentColor | undefined;
  /** A darker fill and dot, for more contrast with the background. */
  highContrast?: boolean | undefined;
};

export interface RadioGroupRootProps<Value extends string = string>
  extends
    Omit<React.ComponentProps<typeof UIRadioGroup<Value>>, keyof RadioGroupRootOwnProps>,
    RadioGroupRootOwnProps {}

/**
 * A set of radios of which one at most is checked: a column of
 * `RadioGroup.Item`s, or `Radio`s laid out yourself. ui-sdk's RadioGroup, a
 * `div` with `role="radiogroup"`, one tab stop with arrow keys between its
 * radios. Its `value` is the checked radio's `value`; with a `name`, a form
 * submits it. Label it with `aria-labelledby` or a `Field.Label`.
 */
export function RadioGroupRoot<Value extends string = string>(
  props: RadioGroupRootProps<Value>,
): React.ReactElement {
  const {
    className,
    style,
    size = radioDefaults.size,
    variant = radioDefaults.variant,
    color,
    highContrast,
    ...rest
  } = props;
  const own = extractProps(
    { ...rest, className: undefined, style: undefined },
    marginPropDefs,
    'st-RadioGroupRoot',
  );
  const context = React.useMemo(
    () => ({ size, variant, color, highContrast }),
    [size, variant, color, highContrast],
  );
  return (
    <RadioGroupContext.Provider value={context}>
      <UIRadioGroup<Value>
        {...own}
        className={mergeClassName(own.className, className)}
        style={mergeStyle(own.style, style)}
      />
    </RadioGroupContext.Provider>
  );
}

// Item

type RadioGroupItemOwnProps = {
  /** Identifies the item: the group's value while the item is checked. */
  value: string;
  /** The label. Without it, the item is the radio alone, to lay out yourself. */
  children?: React.ReactNode;
  /** Classes for the label, or for the radio when there is no label. */
  className?: string | undefined;
  /** Styles for the label, or for the radio when there is no label. */
  style?: React.CSSProperties | undefined;
};

export interface RadioGroupItemProps
  extends
    Omit<
      BaseRadioProps,
      keyof RadioGroupItemOwnProps | 'size' | 'variant' | 'color' | 'highContrast'
    >,
    RadioGroupItemOwnProps {}

/**
 * A radio in a `RadioGroup.Root`, with its label: a Text rendered as a
 * `label`, sized like the radio. `ref`, `render` and the radio props go to the
 * radio; `className`, `style` and the margins go to the label.
 */
export function RadioGroupItem(props: RadioGroupItemProps): React.ReactElement {
  const { children, className, style, ...radioProps } = props;
  const context = React.useContext(RadioGroupContext);
  if (!context) throw new Error('RadioGroup.Item must be inside a RadioGroup.Root.');
  const labelId = React.useId();

  // As in Radix: without a label, the radio alone.
  if (!children) {
    return (
      <BaseRadio
        {...radioProps}
        {...context}
        className={className}
        style={style}
        componentClassName="st-RadioGroupItemRadio"
      />
    );
  }

  const { m, mx, my, mt, mr, mb, ml, ...rest } = radioProps;
  return (
    <Text
      render={<label />}
      id={labelId}
      size={context.size}
      m={m}
      mx={mx}
      my={my}
      mt={mt}
      mr={mr}
      mb={mb}
      ml={ml}
      className={classNames('st-RadioGroupItem', className)}
      style={style}
    >
      <BaseRadio
        // Named by its own label even in a Field.Root, whose label names the group.
        aria-labelledby={labelId}
        {...rest}
        {...context}
        componentClassName="st-RadioGroupItemRadio"
      />
      <span className="st-RadioGroupItemInner">{children}</span>
    </Text>
  );
}
