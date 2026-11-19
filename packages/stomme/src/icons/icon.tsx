import type * as React from 'react';

import { classNames } from '../helpers/class-names';

/** Any `svg` attribute. `width` and `height` default to 15, the grid Radix Icons are drawn on. */
export type IconProps = Omit<React.ComponentProps<'svg'>, 'children'>;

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
 */
export function Icon(props: IconProps & { children: React.ReactNode }): React.ReactElement {
  const { children, className, ...rest } = props;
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
      {...rest}
    >
      {children}
    </svg>
  );
}
