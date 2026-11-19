import { useRender } from '@base-ui/react/use-render';
import type * as React from 'react';

import { classNames } from '../../helpers/class-names';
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
import { headingDefaults, headingPropDefs } from './heading.props';

const propDefs = {
  ...headingPropDefs,
  ...weightPropDefs,
  ...textAlignPropDefs,
  ...leadingTrimPropDefs,
  ...textWrapPropDefs,
  ...marginPropDefs,
};

type HeadingOwnProps = PropsOf<typeof headingPropDefs> &
  WeightProps &
  TextAlignProps &
  LeadingTrimProps &
  TextWrapProps &
  MarginProps &
  TruncateProps &
  TextColorProps;

export interface HeadingProps
  extends Omit<useRender.ComponentProps<'h1'>, keyof HeadingOwnProps>, HeadingOwnProps {}

/**
 * A bold heading: an `h1` at size 6. Pick the level with `render`, e.g.
 * `<Heading render={<h2 />} size="4" />`, independently of the size.
 */
export function Heading(props: HeadingProps): React.ReactElement {
  const {
    render,
    ref,
    color,
    highContrast,
    truncate,
    size = headingDefaults.size,
    ...rest
  } = props;
  return useRender({
    defaultTagName: 'h1',
    render,
    ref,
    props: extractProps(
      { ...rest, size, 'data-accent-color': color },
      propDefs,
      classNames('st-Heading', highContrast && 'st-high-contrast', truncate && 'st-truncate'),
    ),
  });
}
