import { renderElement } from '@ui-sdk/react/primitive';
import type * as React from 'react';

import { classNames } from '../../helpers/class-names';
import type { ElementProps } from '../../helpers/element-props';
import { extractProps } from '../../props/extract-props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { PropsOf } from '../../props/prop-def';
import {
  leadingTrimPropDefs,
  textWrapPropDefs,
  weightPropDefs,
  type LeadingTrimProps,
  type TextColorProps,
  type TextWrapProps,
  type TruncateProps,
  type WeightProps,
} from '../../props/typography.props';
import { textPropDefs } from '../text/text.props';
import { linkDefaults, type LinkUnderline } from './link.props';

const propDefs = {
  ...textPropDefs,
  ...weightPropDefs,
  ...leadingTrimPropDefs,
  ...textWrapPropDefs,
  ...marginPropDefs,
};

type LinkOwnProps = PropsOf<typeof textPropDefs> &
  WeightProps &
  LeadingTrimProps &
  TextWrapProps &
  MarginProps &
  TruncateProps &
  TextColorProps & {
    /**
     * `auto` (the default) underlines on hover, and always when the link is
     * high contrast or sits in coloured text, where colour alone can't mark it.
     */
    underline?: LinkUnderline | undefined;
  };

export interface LinkProps extends Omit<ElementProps<'a'>, keyof LinkOwnProps>, LinkOwnProps {}

/**
 * A link in the accent colour: an `a` that is also a Text. Compose it with a
 * router's link through `render`, e.g. `<Link render={<NextLink href="/" />} />`.
 */
export function Link(props: LinkProps): React.ReactElement {
  const {
    render,
    color,
    highContrast,
    truncate,
    underline = linkDefaults.underline,
    ...rest
  } = props;
  return renderElement(
    'a',
    extractProps(
      // An empty attribute keeps the Theme's accent; see link.css.
      { ...rest, 'data-accent-color': color ?? '' },
      propDefs,
      classNames(
        'st-Text',
        'st-Link',
        `st-underline-${underline}`,
        highContrast && 'st-high-contrast',
        truncate && 'st-truncate',
      ),
    ),
    render,
  );
}
