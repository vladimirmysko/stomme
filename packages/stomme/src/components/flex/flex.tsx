import { renderElement } from '@ui-sdk/react/primitive';
import type * as React from 'react';

import type { ElementProps } from '../../helpers/element-props';
import { extractProps } from '../../props/extract-props';
import { gapPropDefs, type GapProps } from '../../props/gap.props';
import { layoutPropDefs, type LayoutProps } from '../../props/layout.props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { PropsOf } from '../../props/prop-def';
import { flexPropDefs } from './flex.props';

const propDefs = { ...flexPropDefs, ...gapPropDefs, ...layoutPropDefs, ...marginPropDefs };

type FlexOwnProps = PropsOf<typeof flexPropDefs> & GapProps & LayoutProps & MarginProps;

export interface FlexProps extends Omit<ElementProps<'div'>, keyof FlexOwnProps>, FlexOwnProps {}

/** A flexbox container: Box with `display: flex` and props for direction, alignment and gaps. */
export function Flex(props: FlexProps): React.ReactElement {
  const { render, ...rest } = props;
  return renderElement('div', extractProps(rest, propDefs, 'st-Flex'), render);
}
