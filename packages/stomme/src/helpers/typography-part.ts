import type * as React from 'react';

import { headingPropDefs } from '../components/heading/heading.props';
import { textPropDefs } from '../components/text/text.props';
import { extractProps } from '../props/extract-props';
import { marginPropDefs, type MarginProps } from '../props/margin.props';
import type { PropDefs, PropsOf } from '../props/prop-def';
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
} from '../props/typography.props';
import { classNames } from './class-names';
import { mergeClassName, mergeStyle, type StateClassName, type StateStyle } from './state-props';

/*
 * Base UI parts that are text in the type scale (Field's label, a dialog's
 * title, …) take Text's or Heading's props and classes, and keep Base UI's
 * `className` and `style` functions.
 */

const sharedPropDefs = {
  ...weightPropDefs,
  ...textAlignPropDefs,
  ...leadingTrimPropDefs,
  ...textWrapPropDefs,
  ...marginPropDefs,
};

/** Text or Heading: the class, and the `size` scoped to it. */
export type TypographyPartKind = 'text' | 'heading';

const kinds: Record<TypographyPartKind, { className: string; propDefs: PropDefs }> = {
  text: { className: 'st-Text', propDefs: { ...textPropDefs, ...sharedPropDefs } },
  heading: { className: 'st-Heading', propDefs: { ...headingPropDefs, ...sharedPropDefs } },
};

/** Text's and Heading's own props; their `size` takes the same values. */
export type TypographyPartOwnProps = PropsOf<typeof textPropDefs> &
  WeightProps &
  TextAlignProps &
  LeadingTrimProps &
  TextWrapProps &
  MarginProps &
  TruncateProps &
  TextColorProps;

interface TypographyPartProps<State> extends TypographyPartOwnProps {
  className?: StateClassName<State>;
  style?: StateStyle<State>;
}

interface StyleProps {
  className?: string | undefined;
  style?: React.CSSProperties | undefined;
}

/** The part's own props, with the classes and styles for Base UI. */
export type TypographyPartResult<State, Props> = Omit<Props, keyof TypographyPartProps<State>> & {
  className: StateClassName<State>;
  style: StateStyle<State>;
};

/**
 * The classes of a Text (`kind: 'text'`) or a Heading for a Base UI part, plus
 * `componentClassName`, with the part's own props passed through.
 */
export function typographyPartProps<State, Props extends TypographyPartProps<State>>(
  props: Props,
  kind: TypographyPartKind,
  componentClassName: string,
): TypographyPartResult<State, Props> {
  const { className, style, color, highContrast, truncate, ...rest } = props;
  const { className: kindClassName, propDefs } = kinds[kind];
  const own: StyleProps & Record<string, unknown> = extractProps(
    { ...rest, className: undefined, style: undefined, 'data-accent-color': color },
    propDefs,
    classNames(
      kindClassName,
      componentClassName,
      highContrast && 'st-high-contrast',
      truncate && 'st-truncate',
    ),
  );
  return {
    ...(own as Omit<Props, keyof TypographyPartProps<State>>),
    className: mergeClassName(own.className, className),
    style: mergeStyle(own.style, style),
  };
}
