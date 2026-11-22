'use client';

import { Separator as BaseUISeparator } from '@base-ui/react/separator';
import type * as React from 'react';

import type { AccentColor } from '../../colors';
import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import {
  separatorDefaults,
  separatorPropDefs,
  type SeparatorOrientation,
  type SeparatorSize,
} from './separator.props';

const propDefs = { ...separatorPropDefs, ...marginPropDefs };

type SeparatorOwnProps = MarginProps & {
  /** `horizontal` (the default) or `vertical`, responsive. */
  orientation?: Responsive<SeparatorOrientation> | undefined;
  /** `1` to `3` are 16px, 32px and 64px long; `4` fills the container. Responsive, `1` by default. */
  size?: Responsive<SeparatorSize> | undefined;
  /** The colour of the line. `gray` by default, whatever the Theme's accent. */
  color?: AccentColor | undefined;
  /**
   * Whether the line is only visual. `true` by default: it has no role and
   * assistive technology skips it. `false` makes it a `separator`.
   */
  decorative?: boolean | undefined;
  /** The rendered element: a `span`, or whatever `render` gives. */
  ref?: React.Ref<HTMLElement> | undefined;
};

export interface SeparatorProps
  extends Omit<BaseUISeparator.Props, keyof SeparatorOwnProps>, SeparatorOwnProps {}

/**
 * Props that undo Base UI's `role="separator"` and `aria-orientation`. An
 * `undefined` prop is dropped between a server and a client component, which
 * is why this module is a client one: the props must reach Base UI as they are.
 */
const decorativeProps = { role: undefined, 'aria-orientation': undefined };

/**
 * A line between pieces of content. Built on Base UI's Separator, rendered as a
 * `span` so it can sit in a paragraph.
 */
export function Separator(props: SeparatorProps): React.ReactElement {
  const {
    className,
    style,
    render = <span />,
    orientation = separatorDefaults.orientation,
    size = separatorDefaults.size,
    color = separatorDefaults.color,
    decorative = separatorDefaults.decorative,
    ref,
    ...rest
  } = props;
  const own = extractProps(
    {
      ...rest,
      orientation,
      size,
      className: undefined,
      style: undefined,
      'data-accent-color': color,
    },
    propDefs,
    'st-Separator',
  );

  return (
    <BaseUISeparator
      {...(decorative ? decorativeProps : undefined)}
      {...own}
      // Base UI types the ref for its default `div`; the element is a `span`
      // here, or whatever `render` gives.
      ref={ref as React.Ref<HTMLDivElement> | undefined}
      render={render}
      // `aria-orientation` can't change with the viewport: it follows the
      // orientation at the smallest width.
      orientation={
        typeof orientation === 'string' ? orientation : (orientation.initial ?? 'horizontal')
      }
      className={mergeClassName(own.className, className)}
      style={mergeStyle(own.style, style)}
    />
  );
}
