'use client';

import type * as React from 'react';

import { edgeElements } from '../../helpers/edge-elements';
import { BaseButton, type BaseButtonProps } from '../base-button/base-button';
import { buttonDefaults, buttonPropDefs } from './button.props';

export type ButtonProps = BaseButtonProps;

/**
 * A button with a label, and optionally icons beside it. Built on Base UI's
 * Button: it renders a `button` with `type="button"`. Pass `type="submit"` to
 * submit a form, and `render={<div />}` with `nativeButton={false}` for another
 * element.
 *
 * A Stomme icon at the start or end is aligned optically: the padding on its
 * side is measured to the drawing, not to the icon's frame.
 */
export function Button(props: ButtonProps): React.ReactElement {
  // Which edge holds an element, for the optical alignment in button.css.
  const edges = edgeElements(props.children);
  return (
    <BaseButton
      {...props}
      componentClassName={[
        'st-Button',
        edges.start && 'st-starts-with-element',
        edges.end && 'st-ends-with-element',
      ]
        .filter(Boolean)
        .join(' ')}
      sizePropDefs={buttonPropDefs}
      defaults={buttonDefaults}
    />
  );
}
