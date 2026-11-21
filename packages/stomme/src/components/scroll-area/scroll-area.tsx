'use client';

import { ScrollArea as BaseUIScrollArea } from '@base-ui/react/scroll-area';
import type * as React from 'react';

import { classNames } from '../../helpers/class-names';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import {
  scrollAreaDefaults,
  scrollAreaScrollbarPropDefs,
  type ScrollAreaScrollbars,
  type ScrollAreaSize,
} from './scroll-area.props';

/*
 * Radix Themes' ScrollArea on Base UI's parts: a native scroll container with
 * thin overlay scrollbars that show while the pointer is over it or it
 * scrolls. Table.Root wraps its table in one, as in Radix. Not exported from
 * the package yet; see docs/decisions/0015-table.md.
 */

export interface ScrollAreaProps {
  /** What scrolls. */
  children?: React.ReactNode;
  /** Classes of the root, after Stomme's. */
  className?: string | undefined;
  /** `1` to `3`, responsive: the scrollbars' thickness, 4, 8 or 12px. `1` by default. */
  size?: Responsive<ScrollAreaSize> | undefined;
  /** Which scrollbars to show when the content overflows. `both` by default. */
  scrollbars?: ScrollAreaScrollbars | undefined;
}

export function ScrollArea(props: ScrollAreaProps): React.ReactElement {
  const {
    children,
    className,
    size = scrollAreaDefaults.size,
    scrollbars = scrollAreaDefaults.scrollbars,
  } = props;
  const scrollbar = extractProps(
    { size, className: undefined },
    scrollAreaScrollbarPropDefs,
    'st-ScrollAreaScrollbar',
  );
  return (
    <BaseUIScrollArea.Root className={classNames('st-ScrollAreaRoot', className)}>
      <BaseUIScrollArea.Viewport className="st-ScrollAreaViewport">
        {/* At least as wide as the viewport, wider when the children can't
            shrink to fit. Base UI watches its size to move the thumbs. */}
        <BaseUIScrollArea.Content className="st-ScrollAreaContent">
          {children}
        </BaseUIScrollArea.Content>
      </BaseUIScrollArea.Viewport>
      {/* The viewport's focus ring, as in Radix: a positioned sibling, so it is
          painted over whatever fills the viewport's edges (a table's cells). */}
      <div className="st-ScrollAreaViewportFocusRing" />
      {scrollbars !== 'vertical' && (
        <BaseUIScrollArea.Scrollbar orientation="horizontal" className={scrollbar.className}>
          <BaseUIScrollArea.Thumb className="st-ScrollAreaThumb" />
        </BaseUIScrollArea.Scrollbar>
      )}
      {scrollbars !== 'horizontal' && (
        <BaseUIScrollArea.Scrollbar orientation="vertical" className={scrollbar.className}>
          <BaseUIScrollArea.Thumb className="st-ScrollAreaThumb" />
        </BaseUIScrollArea.Scrollbar>
      )}
      {scrollbars === 'both' && <BaseUIScrollArea.Corner className="st-ScrollAreaCorner" />}
    </BaseUIScrollArea.Root>
  );
}
