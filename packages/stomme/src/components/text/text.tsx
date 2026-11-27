import { renderElement } from '@ui-sdk/react/primitive';
import type * as React from 'react';

import { classNames } from '../../helpers/class-names';
import type { ElementProps } from '../../helpers/element-props';
import { extractProps } from '../../props/extract-props';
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
import { textPropDefs } from './text.props';

const propDefs = {
  ...textPropDefs,
  ...weightPropDefs,
  ...textAlignPropDefs,
  ...leadingTrimPropDefs,
  ...textWrapPropDefs,
  ...marginPropDefs,
};

type TextOwnProps = PropsOf<typeof textPropDefs> &
  WeightProps &
  TextAlignProps &
  LeadingTrimProps &
  TextWrapProps &
  MarginProps &
  TruncateProps &
  TextColorProps;

export interface TextProps extends Omit<ElementProps<'span'>, keyof TextOwnProps>, TextOwnProps {}

/**
 * Text in the type scale: a `span`. Render a paragraph, label or `div` with
 * `render`, e.g. `<Text render={<p />} />`. Without `size` it inherits the
 * surrounding font size.
 */
export function Text(props: TextProps): React.ReactElement {
  const { render, color, highContrast, truncate, ...rest } = props;
  // A server component, like Box. See docs/decisions/0007-typography-components.md.
  return renderElement(
    'span',
    extractProps(
      { ...rest, 'data-accent-color': color },
      propDefs,
      classNames('st-Text', highContrast && 'st-high-contrast', truncate && 'st-truncate'),
    ),
    render,
  );
}
