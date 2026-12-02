'use client';

import { ScrollArea as BaseUIScrollArea } from '@base-ui/react/scroll-area';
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
 * Radix Themes' ScrollArea on Base UI's parts: a native scroll container with
 * thin overlay scrollbars. Table.Root wraps its table in one, as in Radix.
 * See docs/decisions/0015-table.md and 0021-scroll-area.md.
 */

/**
 * How long Base UI keeps a scrollbar `data-scrolling` after the last scroll
 * event (its internal `SCROLL_TIMEOUT`). The `scroll` type's hide delay counts
 * from the last scroll event, as in Radix, so this much of it has passed by
 * the time the attribute goes.
 */
const baseUIScrollTimeout = 500;

type RootProps = BaseUIScrollArea.Root.Props;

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
   * scrolling stops (`scroll`). `0` for `hover`, `600` for `scroll`; under
   * `scroll` it is at least 500, Base UI's scrolling timeout.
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
  extends Omit<BaseUIScrollArea.Viewport.Props, keyof ScrollAreaOwnProps>, ScrollAreaOwnProps {}

/**
 * A native scroll container with thin overlay scrollbars, built on Base UI's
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
  const hideDelay = Math.max(
    0,
    type === 'scroll' ? scrollHideDelay - baseUIScrollTimeout : scrollHideDelay,
  );
  const scrollbarStyle =
    hideDelay > 0
      ? ({ '--scrollarea-scroll-hide-delay': `${hideDelay}ms` } as React.CSSProperties)
      : undefined;
  const keepMounted = type === 'always';

  return (
    <BaseUIScrollArea.Root
      render={render}
      className={mergeClassName(rootClassName, className)}
      style={mergeStyle(rootStyle, style)}
    >
      <BaseUIScrollArea.Viewport
        {...viewportProps}
        className="st-ScrollAreaViewport"
        // Base UI sets `overflow: scroll` inline; an axis without a scrollbar
        // is clipped instead, as Radix's viewport does.
        style={
          scrollbars === 'vertical'
            ? { overflowX: 'hidden' }
            : scrollbars === 'horizontal'
              ? { overflowY: 'hidden' }
              : undefined
        }
      >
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
        <BaseUIScrollArea.Scrollbar
          orientation="horizontal"
          keepMounted={keepMounted}
          className={scrollbar.className}
          style={scrollbarStyle}
          data-radius={radius}
        >
          <BaseUIScrollArea.Thumb className="st-ScrollAreaThumb" />
        </BaseUIScrollArea.Scrollbar>
      )}
      {scrollbars !== 'horizontal' && (
        <BaseUIScrollArea.Scrollbar
          orientation="vertical"
          keepMounted={keepMounted}
          className={scrollbar.className}
          style={scrollbarStyle}
          data-radius={radius}
        >
          <BaseUIScrollArea.Thumb className="st-ScrollAreaThumb" />
        </BaseUIScrollArea.Scrollbar>
      )}
      {scrollbars === 'both' && <BaseUIScrollArea.Corner className="st-ScrollAreaCorner" />}
    </BaseUIScrollArea.Root>
  );
}
