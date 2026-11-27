import { renderElement } from '@ui-sdk/react/primitive';
import type * as React from 'react';

import type { ElementProps } from '../../helpers/element-props';
import { extractProps } from '../../props/extract-props';
import { layoutPropDefs, type LayoutProps } from '../../props/layout.props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { PropsOf } from '../../props/prop-def';
import { containerDefaults, containerPropDefs } from './container.props';

const propDefs = { ...containerPropDefs, ...layoutPropDefs, ...marginPropDefs };

type ContainerOwnProps = PropsOf<typeof containerPropDefs> & LayoutProps & MarginProps;

export interface ContainerProps
  extends Omit<ElementProps<'div'>, keyof ContainerOwnProps>, ContainerOwnProps {}

/**
 * Centres its content and caps its width at one of four sizes. Layout props
 * apply to the outer element, which fills the available width; the content
 * sits in an inner `.st-ContainerInner` element.
 */
export function Container(props: ContainerProps): React.ReactElement {
  const { render, children, size = containerDefaults.size, ...rest } = props;
  return renderElement(
    'div',
    extractProps(
      { ...rest, size, children: <div className="st-ContainerInner">{children}</div> },
      propDefs,
      'st-Container',
    ),
    render,
  );
}
