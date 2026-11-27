import { renderElement } from '@ui-sdk/react/primitive';
import type * as React from 'react';

import { classNames } from '../../helpers/class-names';
import type { ElementProps } from '../../helpers/element-props';
import { extractProps } from '../../props/extract-props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { PropsOf } from '../../props/prop-def';
import {
  textWrapPropDefs,
  weightPropDefs,
  type TextColorProps,
  type TextWrapProps,
  type TruncateProps,
  type WeightProps,
} from '../../props/typography.props';
import { textPropDefs } from '../text/text.props';

const propDefs = { ...textPropDefs, ...weightPropDefs, ...textWrapPropDefs, ...marginPropDefs };

type BlockquoteOwnProps = PropsOf<typeof textPropDefs> &
  WeightProps &
  TextWrapProps &
  MarginProps &
  TruncateProps &
  TextColorProps;

export interface BlockquoteProps
  extends Omit<ElementProps<'blockquote'>, keyof BlockquoteOwnProps>, BlockquoteOwnProps {}

/** A `blockquote` with an accent bar at its start. It is a Text, with Text's `size` steps. */
export function Blockquote(props: BlockquoteProps): React.ReactElement {
  const { render, color, highContrast, truncate, ...rest } = props;
  return renderElement(
    'blockquote',
    extractProps(
      { ...rest, 'data-accent-color': color },
      propDefs,
      classNames(
        'st-Text',
        'st-Blockquote',
        highContrast && 'st-high-contrast',
        truncate && 'st-truncate',
      ),
    ),
    render,
  );
}
