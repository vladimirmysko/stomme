import type { RenderProp } from '@ui-sdk/react/primitive';
import type * as React from 'react';

/**
 * The props of an element Stomme renders through ui-sdk's `renderElement`: the
 * element's own, `ref` included, and `render` to swap it for another element.
 * Plain `className` and `style`, since such an element has no state.
 */
export type ElementProps<Tag extends keyof React.JSX.IntrinsicElements> =
  React.ComponentProps<Tag> & {
    /** Renders your own element in place of the default one, e.g. `render={<section />}`. */
    render?: RenderProp | undefined;
  };
