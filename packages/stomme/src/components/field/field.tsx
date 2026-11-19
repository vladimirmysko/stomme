'use client';

import { Field as BaseField } from '@base-ui/react/field';
import { useRender } from '@base-ui/react/use-render';
import type * as React from 'react';

import type { AccentColor } from '../../colors';
import { classNames } from '../../helpers/class-names';
import {
  mergeClassName,
  mergeStyle,
  type StateClassName,
  type StateStyle,
} from '../../helpers/state-props';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { gapPropDefs } from '../../props/gap.props';
import { paddingPropDefs } from '../../props/layout.props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { PropsOf } from '../../props/prop-def';
import {
  leadingTrimPropDefs,
  textAlignPropDefs,
  textWrapPropDefs,
  weightPropDefs,
  type LeadingTrimProps,
  type TextAlignProps,
  type TextColorProps,
  type TextWrapProps,
  type TruncateProps,
  type WeightProps,
} from '../../props/typography.props';
import { textPropDefs } from '../text/text.props';
import type { ThemeRadius } from '../theme/theme.props';
import {
  fieldControlPropDefs,
  fieldDefaults,
  type FieldControlType,
  type FieldSize,
  type FieldVariant,
} from './field.props';

/*
 * Base UI's Field with Radix Themes' TextField as its control. Base UI supplies
 * labelling, descriptions, validation and the state attributes
 * (`data-invalid`, `data-disabled`, …); see docs/decisions/0009-field.md.
 */

// Root

const rootPropDefs: Pick<typeof gapPropDefs, 'gap'> & typeof marginPropDefs = {
  gap: gapPropDefs.gap,
  ...marginPropDefs,
};

type FieldRootOwnProps = PropsOf<typeof rootPropDefs>;

export interface FieldRootProps
  extends Omit<BaseField.Root.Props, keyof FieldRootOwnProps>, FieldRootOwnProps {}

/**
 * Groups a label, a control, a description and error messages, and validates
 * the control. A column of its parts, `gap` apart: `2` (8px) unless set, a
 * space step or any CSS length, responsive.
 */
export function FieldRoot(props: FieldRootProps): React.ReactElement {
  const { className, style, ...rest } = props;
  const own = extractProps(
    { ...rest, className: undefined, style: undefined },
    rootPropDefs,
    'st-FieldRoot',
  );
  return (
    <BaseField.Root
      {...own}
      className={mergeClassName(own.className, className)}
      style={mergeStyle(own.style, style)}
    />
  );
}

// Label, Description and Error: text in the type scale, like Text.

const textPartPropDefs = {
  ...textPropDefs,
  ...weightPropDefs,
  ...textAlignPropDefs,
  ...leadingTrimPropDefs,
  ...textWrapPropDefs,
  ...marginPropDefs,
};

type TextPartOwnProps = PropsOf<typeof textPropDefs> &
  WeightProps &
  TextAlignProps &
  LeadingTrimProps &
  TextWrapProps &
  MarginProps &
  TruncateProps &
  TextColorProps;

interface TextPartProps<State> extends TextPartOwnProps {
  className?: StateClassName<State>;
  style?: StateStyle<State>;
}

/** Text's classes for a Base UI part, keeping its `className` and `style` functions. */
function textPartProps<State, Props extends TextPartProps<State>>(
  props: Props,
  componentClassName: string,
) {
  const { className, style, color, highContrast, truncate, ...rest } = props;
  const own = extractProps(
    { ...rest, className: undefined, style: undefined, 'data-accent-color': color },
    textPartPropDefs,
    classNames(
      'st-Text',
      componentClassName,
      highContrast && 'st-high-contrast',
      truncate && 'st-truncate',
    ),
  );
  return {
    ...own,
    className: mergeClassName(own.className, className),
    style: mergeStyle(own.style, style),
  };
}

export interface FieldLabelProps
  extends Omit<BaseField.Label.Props, keyof TextPartOwnProps>, TextPartOwnProps {}

/** The control's label: a `label` at size 2, medium weight. */
export function FieldLabel(props: FieldLabelProps): React.ReactElement {
  const { size = '2', weight = 'medium', ...rest } = props;
  return <BaseField.Label {...textPartProps({ ...rest, size, weight }, 'st-FieldLabel')} />;
}

export interface FieldDescriptionProps
  extends Omit<BaseField.Description.Props, keyof TextPartOwnProps>, TextPartOwnProps {}

/**
 * A hint about the control, which Base UI links to it with
 * `aria-describedby`: a `p` at size 2, in gray.
 */
export function FieldDescription(props: FieldDescriptionProps): React.ReactElement {
  const { size = '2', ...rest } = props;
  return <BaseField.Description {...textPartProps({ ...rest, size }, 'st-FieldDescription')} />;
}

export interface FieldErrorProps
  extends Omit<BaseField.Error.Props, keyof TextPartOwnProps>, TextPartOwnProps {}

/**
 * A message shown when the control fails validation (`match` picks which
 * failure): a `div` at size 2, in red unless given another `color`.
 */
export function FieldError(props: FieldErrorProps): React.ReactElement {
  const { size = '2', color = 'red', ...rest } = props;
  return <BaseField.Error {...textPartProps({ ...rest, size, color }, 'st-FieldError')} />;
}

// Control

const controlPropDefs = { ...fieldControlPropDefs, ...marginPropDefs };

type FieldControlOwnProps = MarginProps & {
  /** `1` to `3`, responsive. */
  size?: Responsive<FieldSize> | undefined;
  /** `surface` by default. */
  variant?: FieldVariant | undefined;
  /** An accent colour for this field only; it colours the soft variant and focus ring. */
  color?: AccentColor | undefined;
  /** Corner radius for this field only; defaults to the Theme's. */
  radius?: ThemeRadius | undefined;
  type?: FieldControlType | undefined;
  /** Classes for the box around the `input`. Its state is on the `input`, as data attributes. */
  className?: string | undefined;
  /** Styles for the box around the `input`. */
  style?: React.CSSProperties | undefined;
  /** `Field.Slot`s, beside the text. */
  children?: React.ReactNode;
};

export interface FieldControlProps
  extends Omit<BaseField.Control.Props, keyof FieldControlOwnProps>, FieldControlOwnProps {}

/**
 * A text field: Base UI's Field control (an `input`) in a box with Radix Themes'
 * look, and `Field.Slot`s beside it for icons and buttons. Props other than
 * the box's (`size`, `variant`, `color`, `radius`, the margins, `className`,
 * `style`) go to the `input`, and so do `ref` and `render`. Works inside a
 * `Field.Root` or on its own.
 */
export function FieldControl(props: FieldControlProps): React.ReactElement {
  const {
    children,
    size = fieldDefaults.size,
    variant = fieldDefaults.variant,
    color,
    radius,
    ...rest
  } = props;
  const {
    className: boxClassName,
    style: boxStyle,
    ...inputProps
  } = extractProps(
    { ...rest, size },
    controlPropDefs,
    classNames('st-FieldControl', `st-variant-${variant}`),
  );
  return (
    <div
      className={boxClassName}
      style={boxStyle}
      data-accent-color={color}
      data-radius={radius}
      onPointerDown={focusInput}
    >
      <BaseField.Control spellCheck={false} {...inputProps} className="st-FieldInput" />
      {children}
    </div>
  );
}

/** The end slots, as field.css places them: see `.st-FieldSlot` there. */
const endSlotSelector =
  ".st-FieldSlot[data-side='right'], .st-FieldSlot:not([data-side='right']) ~ .st-FieldSlot:not([data-side='left'])";

/**
 * A press on the box or a slot focuses the input, with the caret at the start
 * for a start slot and at the end for an end slot. Presses on the input itself
 * or on a button or link in a slot are left alone.
 */
function focusInput(event: React.PointerEvent<HTMLDivElement>): void {
  const target = event.target as Element;
  if (target.closest('input, button, a')) return;
  const input = event.currentTarget.querySelector<HTMLInputElement>(':scope > .st-FieldInput');
  if (!input) return;
  const caret = target.closest(endSlotSelector) ? input.value.length : 0;
  requestAnimationFrame(() => {
    try {
      input.setSelectionRange(caret, caret);
    } catch {
      // Some input types (email, number, date, …) have no selection; browsers throw.
    }
    input.focus();
  });
}

// Slot

const slotPropDefs: Pick<typeof gapPropDefs, 'gap'> &
  Pick<typeof paddingPropDefs, 'px' | 'pl' | 'pr'> = {
  gap: gapPropDefs.gap,
  px: paddingPropDefs.px,
  pl: paddingPropDefs.pl,
  pr: paddingPropDefs.pr,
};

type FieldSlotOwnProps = PropsOf<typeof slotPropDefs> & {
  /**
   * Which side of the text it sits on; `left` is the start, so it flips in
   * right-to-left text. Without it, the first slot goes left and any after it
   * right.
   */
  side?: 'left' | 'right' | undefined;
  /** Colour the slot's content with step 11 of this scale. */
  color?: AccentColor | undefined;
};

export interface FieldSlotProps
  extends Omit<useRender.ComponentProps<'div'>, keyof FieldSlotOwnProps>, FieldSlotOwnProps {}

/** Icons, buttons or text inside a `Field.Control`, beside the input. */
export function FieldSlot(props: FieldSlotProps): React.ReactElement {
  const { render, ref, side, color, ...rest } = props;
  return useRender({
    defaultTagName: 'div',
    render,
    ref,
    props: extractProps(
      { ...rest, 'data-side': side, 'data-accent-color': color },
      slotPropDefs,
      'st-FieldSlot',
    ),
  });
}

// Validity

export type FieldValidityProps = BaseField.Validity.Props;

/** Base UI's Field.Validity, unchanged: renders its children function with the field's validity. */
export const FieldValidity: typeof BaseField.Validity = BaseField.Validity;
