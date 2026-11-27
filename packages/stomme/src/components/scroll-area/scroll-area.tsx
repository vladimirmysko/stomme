'use client';

import {
  ScrollArea as UIScrollArea,
  ScrollAreaContent,
  ScrollAreaCorner,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from '@ui-sdk/react/scroll-area';
import type * as React from 'react';

import { classNames } from '../../helpers/class-names';
import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { ThemeRadius } from '../theme/theme.props';
import {
  scrollAreaDefaults,
  scrollAreaScrollbarPropDefs,
  type ScrollAreaScrollbars,
  type ScrollAreaSize,
  type ScrollAreaType,
} from './scroll-area.props';

/*
 * Radix Themes' ScrollArea on ui-sdk's parts: a native scroll container with
 * thin overlay scrollbars. ui-sdk decides when a bar shows, by `type` and
 * `scrollHideDelay`, as Radix does. Table.Root wraps its table in one, as in
 * Radix. See docs/decisions/0015-table.md and 0021-scroll-area.md.
 */

type RootProps = React.ComponentProps<typeof UIScrollArea>;

type ScrollAreaOwnProps = MarginProps & {
  /** `1` to `3`, responsive: the scrollbars' thickness, 4, 8 or 12px. `1` by default. */
  size?: Responsive<ScrollAreaSize> | undefined;
  /** Corner radius of the scrollbars only; defaults to the Theme's. */
  radius?: ThemeRadius | undefined;
  /**
   * Which axes scroll: `vertical`, `horizontal` or `both` (the default). The
   * other axis is clipped, as in Radix.
   */
  scrollbars?: ScrollAreaScrollbars | undefined;
  /**
   * When the scrollbars show: `hover` (the default) while the pointer is over
   * the area or it scrolls; `scroll` while it scrolls; `auto` whenever the
   * content overflows; `always`, even when it doesn't.
   */
  type?: ScrollAreaType | undefined;
  /**
   * Milliseconds the scrollbars stay after the pointer leaves (`hover`) or
   * scrolling stops (`scroll`). `0` for `hover`, `600` for `scroll`.
   */
  scrollHideDelay?: number | undefined;
  /** Classes of the root, after Stomme's. */
  className?: RootProps['className'];
  /** Styles of the root: give the area a height or a maximum height here. */
  style?: RootProps['style'];
  /** Renders the root as another element. The children still go in the viewport. */
  render?: RootProps['render'];
};

export interface ScrollAreaProps
  extends
    Omit<React.ComponentProps<typeof ScrollAreaViewport>, keyof ScrollAreaOwnProps | 'children'>,
    ScrollAreaOwnProps {
  /** The content, in the viewport. */
  children?: React.ReactNode;
}

/**
 * A native scroll container with thin overlay scrollbars, built on ui-sdk's
 * ScrollArea. As in Radix, `className`, `style`, `render` and the margins go to
 * the root, which fills its container; `ref` and every other prop go to the
 * viewport, the element that scrolls.
 */
export function ScrollArea(props: ScrollAreaProps): React.ReactElement {
  const {
    render,
    className,
    style,
    children,
    size = scrollAreaDefaults.size,
    radius,
    scrollbars = scrollAreaDefaults.scrollbars,
    type = scrollAreaDefaults.type,
    scrollHideDelay = scrollAreaDefaults.scrollHideDelay[type],
    ...rest
  } = props;
  const {
    className: rootClassName,
    style: rootStyle,
    ...viewportProps
  } = extractProps(
    { ...rest, className: undefined, style: undefined },
    marginPropDefs,
    'st-ScrollAreaRoot',
  );
  const scrollbar = extractProps(
    { size, className: undefined },
    scrollAreaScrollbarPropDefs,
    classNames('st-ScrollAreaScrollbar', `st-type-${type}`),
  );
  return (
    <UIScrollArea
      type={type}
      scrollHideDelay={scrollHideDelay}
      render={render}
      className={mergeClassName(rootClassName, className)}
      style={mergeStyle(rootStyle, style)}
    >
      <ScrollAreaViewport
        {...viewportProps}
        // An axis without a scrollbar is clipped; see scroll-area.css.
        className={classNames('st-ScrollAreaViewport', `st-scrollbars-${scrollbars}`)}
      >
        {/* At least as wide as the viewport, wider when the children can't
            shrink to fit. ui-sdk watches its size to move the thumbs. */}
        <ScrollAreaContent className="st-ScrollAreaContent">{children}</ScrollAreaContent>
      </ScrollAreaViewport>
      {/* The viewport's focus ring, as in Radix: a positioned sibling, so it is
          painted over whatever fills the viewport's edges (a table's cells). */}
      <div className="st-ScrollAreaViewportFocusRing" />
      {scrollbars !== 'vertical' && (
        <ScrollAreaScrollbar
          orientation="horizontal"
          className={scrollbar.className}
          data-radius={radius}
        >
          <ScrollAreaThumb className="st-ScrollAreaThumb" />
        </ScrollAreaScrollbar>
      )}
      {scrollbars !== 'horizontal' && (
        <ScrollAreaScrollbar
          orientation="vertical"
          className={scrollbar.className}
          data-radius={radius}
        >
          <ScrollAreaThumb className="st-ScrollAreaThumb" />
        </ScrollAreaScrollbar>
      )}
      {scrollbars === 'both' && <ScrollAreaCorner className="st-ScrollAreaCorner" />}
    </UIScrollArea>
  );
}
