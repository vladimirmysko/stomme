import { renderElement } from '@ui-sdk/react/primitive';
import type * as React from 'react';

import { classNames } from '../../helpers/class-names';
import type { ElementProps } from '../../helpers/element-props';

export type VisuallyHiddenProps = ElementProps<'span'>;

/**
 * Content for assistive technology only: read out by screen readers, not drawn.
 * A label for an icon-only control, or the text of a button while it shows a
 * spinner.
 */
export function VisuallyHidden(props: VisuallyHiddenProps): React.ReactElement {
  const { render, className, ...rest } = props;
  return renderElement(
    'span',
    { ...rest, className: classNames('st-VisuallyHidden', className) },
    render,
  );
}
