'use client';

import { Field as BaseField } from '@base-ui/react/field';
import type * as React from 'react';

import type { AccentColor } from '../../colors';
import { classNames } from '../../helpers/class-names';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { ThemeRadius } from '../theme/theme.props';
import {
  textAreaDefaults,
  textAreaPropDefs,
  type TextAreaResize,
  type TextAreaSize,
  type TextAreaVariant,
} from './text-area.props';

const propDefs = { ...textAreaPropDefs, ...marginPropDefs };

type TextAreaOwnProps = MarginProps & {
  ref?: React.Ref<HTMLTextAreaElement> | undefined;
  /** `1` to `3`, responsive: at least 48px, 64px or 80px tall. `2` by default. */
  size?: Responsive<TextAreaSize> | undefined;
  /** `surface` by default. */
  variant?: TextAreaVariant | undefined;
  /** An accent colour for this text area only; it colours the soft variant and focus ring. */
  color?: AccentColor | undefined;
  /** Corner radius for this text area only; defaults to the Theme's. */
  radius?: ThemeRadius | undefined;
  /** Which way it can be dragged larger: `none` by default, responsive. */
  resize?: Responsive<TextAreaResize> | undefined;
  /** Called with the new value as it changes, as in Base UI's Field.Control. */
  onValueChange?: BaseField.Control.Props['onValueChange'];
  /** Replaces the `textarea`, as Base UI's `render` does; render a `textarea`. */
  render?: BaseField.Control.Props['render'];
  /** Classes for the box around the `textarea`. Its state is on the `textarea`, as data attributes. */
  className?: string | undefined;
  /** Styles for the box around the `textarea`: its `width` and `height`, for one. */
  style?: React.CSSProperties | undefined;
};

export interface TextAreaProps
  extends
    Omit<React.ComponentPropsWithoutRef<'textarea'>, keyof TextAreaOwnProps | 'children'>,
    TextAreaOwnProps {}

/**
 * A multi-line text input: Base UI's Field control rendered as a `textarea`,
 * in a box with the props and look of Radix Themes' TextArea. Props other than
 * the box's (`size`, `variant`, `color`, `radius`, `resize`, the margins,
 * `className`, `style`) go to the `textarea`, and so do `ref` and `render`.
 * Inside a `Field.Root` it is labelled, described and validated like
 * `Field.Control`, and turns red when invalid; it also works on its own.
 */
export function TextArea(props: TextAreaProps): React.ReactElement {
  const {
    size = textAreaDefaults.size,
    variant = textAreaDefaults.variant,
    color,
    radius,
    render,
    ...rest
  } = props;
  const {
    className: boxClassName,
    style: boxStyle,
    ...textAreaProps
  } = extractProps(
    { ...rest, size },
    propDefs,
    classNames('st-TextAreaRoot', `st-variant-${variant}`),
  );
  return (
    <div className={boxClassName} style={boxStyle} data-accent-color={color} data-radius={radius}>
      <BaseField.Control
        // Base UI types its props for an `input`; the element is a `textarea`.
        {...(textAreaProps as BaseField.Control.Props)}
        render={render ?? <textarea />}
        className="st-TextAreaInput"
      />
    </div>
  );
}
