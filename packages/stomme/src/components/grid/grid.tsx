import { renderElement } from '@ui-sdk/react/primitive';
import type * as React from 'react';

import type { ElementProps } from '../../helpers/element-props';
import { extractProps } from '../../props/extract-props';
import { gapPropDefs, type GapProps } from '../../props/gap.props';
import { layoutPropDefs, type LayoutProps } from '../../props/layout.props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { PropsOf } from '../../props/prop-def';
import { gridPropDefs } from './grid.props';

const propDefs = { ...gridPropDefs, ...gapPropDefs, ...layoutPropDefs, ...marginPropDefs };

type GridOwnProps = PropsOf<typeof gridPropDefs> & GapProps & LayoutProps & MarginProps;

export interface GridProps extends Omit<ElementProps<'div'>, keyof GridOwnProps>, GridOwnProps {}

/**
 * A grid container. `columns` and `rows` take a track count (`"3"` is three
 * equal columns) or any `grid-template-*` value.
 */
export function Grid(props: GridProps): React.ReactElement {
  const { render, ...rest } = props;
  return renderElement('div', extractProps(rest, propDefs, 'st-Grid'), render);
}
