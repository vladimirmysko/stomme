import { useRender } from '@base-ui/react/use-render';
import type * as React from 'react';

import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { PropsOf } from '../../props/prop-def';
import { insetPropDefs, type InsetClip, type InsetPadding, type InsetSide } from './inset.props';

const propDefs = { ...insetPropDefs, ...marginPropDefs };

type InsetOwnProps = MarginProps &
  Omit<PropsOf<typeof insetPropDefs>, 'side' | 'clip' | 'p'> & {
    /**
     * The edges the content bleeds over: `all` (the default), `x`, `y`, or
     * `top`, `bottom`, `left` or `right`, which also take the two edges beside
     * it. Responsive.
     */
    side?: Responsive<InsetSide> | undefined;
    /**
     * `border-box` (the default) stops at the inside of the container's
     * border, which shows around the content; `padding-box` runs under the
     * border to the container's outer edge. Responsive.
     */
    clip?: Responsive<InsetClip> | undefined;
    /**
     * `current` gives the content the container's padding back, so text inside
     * lines up with the content around it; `0` removes it. Responsive, as are
     * `px`, `py`, `pt`, `pr`, `pb` and `pl`.
     */
    p?: Responsive<InsetPadding> | undefined;
  };

export interface InsetProps
  extends Omit<useRender.ComponentProps<'div'>, keyof InsetOwnProps>, InsetOwnProps {}

/**
 * Content that bleeds into the padding of its container, such as an image
 * at the top of a card. It pulls itself out with negative margins by the
 * container's `--inset-padding-*`, which Dialog, HoverCard and the cards set,
 * and clips the content to the container's corners.
 */
export function Inset(props: InsetProps): React.ReactElement {
  const { render, ref, ...rest } = props;
  // No 'use client': on the server `useRender` runs no hooks, so Inset is a
  // server component.
  return useRender({ render, ref, props: extractProps(rest, propDefs, 'st-Inset') });
}
