import { useRender } from '@base-ui/react/use-render';
import type * as React from 'react';

import { classNames } from '../../helpers/class-names';

export type VisuallyHiddenProps = useRender.ComponentProps<'span'>;

/**
 * Content for assistive technology only: read out by screen readers, not drawn.
 * A label for an icon-only control, or the text of a button while it shows a
 * spinner.
 */
export function VisuallyHidden(props: VisuallyHiddenProps): React.ReactElement {
  const { render, ref, className, ...rest } = props;
  return useRender({
    defaultTagName: 'span',
    render,
    ref,
    props: { ...rest, className: classNames('st-VisuallyHidden', className) },
  });
}
