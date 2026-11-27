import { renderElement } from '@ui-sdk/react/primitive';
import type * as React from 'react';

import type { ElementProps } from '../../helpers/element-props';
import { extractProps } from '../../props/extract-props';
import { layoutPropDefs, type LayoutProps } from '../../props/layout.props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { PropsOf } from '../../props/prop-def';
import { boxPropDefs } from './box.props';

const propDefs = { ...boxPropDefs, ...layoutPropDefs, ...marginPropDefs };

type BoxOwnProps = PropsOf<typeof boxPropDefs> & LayoutProps & MarginProps;

export interface BoxProps extends Omit<ElementProps<'div'>, keyof BoxOwnProps>, BoxOwnProps {}

/**
 * The most basic layout element: a `div` with the layout and margin props.
 * Render another element with `render`, e.g. `<Box render={<span />} />`.
 */
export function Box(props: BoxProps): React.ReactElement {
  const { render, ...rest } = props;
  // No 'use client': `renderElement` runs no hooks, so Box is a server
  // component. See docs/decisions/0006-layout-components.md.
  return renderElement('div', extractProps(rest, propDefs, 'st-Box'), render);
}
