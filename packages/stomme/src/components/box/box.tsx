import { useRender } from '@base-ui/react/use-render';
import type * as React from 'react';

import { extractProps } from '../../props/extract-props';
import { layoutPropDefs, type LayoutProps } from '../../props/layout.props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { PropsOf } from '../../props/prop-def';
import { boxPropDefs } from './box.props';

const propDefs = { ...boxPropDefs, ...layoutPropDefs, ...marginPropDefs };

type BoxOwnProps = PropsOf<typeof boxPropDefs> & LayoutProps & MarginProps;

export interface BoxProps
  extends Omit<useRender.ComponentProps<'div'>, keyof BoxOwnProps>, BoxOwnProps {}

/**
 * The most basic layout element: a `div` with the layout and margin props.
 * Render another element with `render`, e.g. `<Box render={<span />} />`.
 */
export function Box(props: BoxProps): React.ReactElement {
  const { render, ref, ...rest } = props;
  // No 'use client': on the server `useRender` runs no hooks, so Box is a server
  // component. See docs/decisions/0006-layout-components.md.
  return useRender({ render, ref, props: extractProps(rest, propDefs, 'st-Box') });
}
