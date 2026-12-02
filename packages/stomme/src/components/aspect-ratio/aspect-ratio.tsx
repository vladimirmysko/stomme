import { useRender } from '@base-ui/react/use-render';
import type * as React from 'react';

import { mapResponsive, type Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { aspectRatioPropDefs } from './aspect-ratio.props';

type AspectRatioOwnProps = {
  /**
   * Width divided by height, such as `16 / 9`. Responsive; `1` (a square) by
   * default. A value that isn't a positive number is ignored.
   */
  ratio?: Responsive<number> | undefined;
};

export interface AspectRatioProps
  extends Omit<useRender.ComponentProps<'div'>, keyof AspectRatioOwnProps>, AspectRatioOwnProps {}

function ratioValue(ratio: number): string {
  return Number.isFinite(ratio) && ratio > 0 ? String(ratio) : '';
}

/**
 * Content at a set width-to-height ratio: an image, a video or a map. It fills
 * the width of its container and takes its height from the ratio; give the
 * content `width: 100%` and `height: 100%` to fill it.
 */
export function AspectRatio(props: AspectRatioProps): React.ReactElement {
  const { render, ref, ratio, ...rest } = props;
  // No 'use client': on the server `useRender` runs no hooks, so AspectRatio is
  // a server component.
  return useRender({
    render,
    ref,
    props: extractProps(
      { ...rest, ratio: mapResponsive(ratio, ratioValue) },
      aspectRatioPropDefs,
      'st-AspectRatio',
    ),
  });
}
