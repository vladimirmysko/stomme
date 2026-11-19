import { useRender } from '@base-ui/react/use-render';
import type * as React from 'react';

import { extractProps } from '../../props/extract-props';
import { gapPropDefs, type GapProps } from '../../props/gap.props';
import { layoutPropDefs, type LayoutProps } from '../../props/layout.props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { PropsOf } from '../../props/prop-def';
import { flexPropDefs } from './flex.props';

const propDefs = { ...flexPropDefs, ...gapPropDefs, ...layoutPropDefs, ...marginPropDefs };

type FlexOwnProps = PropsOf<typeof flexPropDefs> & GapProps & LayoutProps & MarginProps;

export interface FlexProps
  extends Omit<useRender.ComponentProps<'div'>, keyof FlexOwnProps>, FlexOwnProps {}

/** A flexbox container: Box with `display: flex` and props for direction, alignment and gaps. */
export function Flex(props: FlexProps): React.ReactElement {
  const { render, ref, ...rest } = props;
  return useRender({ render, ref, props: extractProps(rest, propDefs, 'st-Flex') });
}
