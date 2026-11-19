import { useRender } from '@base-ui/react/use-render';
import type * as React from 'react';

import { extractProps } from '../../props/extract-props';
import { gapPropDefs, type GapProps } from '../../props/gap.props';
import { layoutPropDefs, type LayoutProps } from '../../props/layout.props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { PropsOf } from '../../props/prop-def';
import { gridPropDefs } from './grid.props';

const propDefs = { ...gridPropDefs, ...gapPropDefs, ...layoutPropDefs, ...marginPropDefs };

type GridOwnProps = PropsOf<typeof gridPropDefs> & GapProps & LayoutProps & MarginProps;

export interface GridProps
  extends Omit<useRender.ComponentProps<'div'>, keyof GridOwnProps>, GridOwnProps {}

/**
 * A grid container. `columns` and `rows` take a track count (`"3"` is three
 * equal columns) or any `grid-template-*` value.
 */
export function Grid(props: GridProps): React.ReactElement {
  const { render, ref, ...rest } = props;
  return useRender({ render, ref, props: extractProps(rest, propDefs, 'st-Grid') });
}
