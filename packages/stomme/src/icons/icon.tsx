import type * as React from 'react';

import { classNames } from '../helpers/class-names';

/** Any `svg` attribute. `width` and `height` default to 15, the grid Radix Icons are drawn on. */
export type IconProps = Omit<React.ComponentProps<'svg'>, 'children'>;

/** Empty space beside an icon's drawing, in units of its 15-unit grid. */
export interface IconInsets {
  left: number;
  right: number;
}

/**
 * The frame every icon draws in: a 15 by 15 `svg` filled with the text colour,
 * so `color` (the CSS property or the attribute) recolours it.
 *
 * Icons are decorative by default and hidden from assistive technology. Give
 * one an `aria-label` or `aria-labelledby` and it becomes an image with that
 * name instead.
 *
 * Without `width` or `height` an icon carries the `st-Icon` class, which lets a
 * component size it to fit, as Button does. With either, it keeps that size.
 *
 * `insets`, written by scripts/icons.ts, is how far the drawing stays from the
 * left and right edges. It becomes `--icon-inset-left` / `--icon-inset-right`,
 * which a Button reads to pull an icon at its edge into the padding by that
 * much, so the padding is measured to the drawing rather than to the frame.
 */
export function Icon(
  props: IconProps & { children: React.ReactNode; insets: IconInsets },
): React.ReactElement {
  const { children, className, insets, style, ...rest } = props;
  const labelled = rest['aria-label'] !== undefined || rest['aria-labelledby'] !== undefined;
  const sized = rest.width !== undefined || rest.height !== undefined;
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="currentColor"
      aria-hidden={labelled ? undefined : true}
      role={labelled ? 'img' : undefined}
      className={classNames(!sized && 'st-Icon', className)}
      style={
        {
          '--icon-inset-left': insets.left,
          '--icon-inset-right': insets.right,
          ...style,
        } as React.CSSProperties
      }
      {...rest}
    >
      {children}
    </svg>
  );
}
