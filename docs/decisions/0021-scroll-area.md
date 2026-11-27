# 0021. A public ScrollArea on Base UI's ScrollArea

**Status:** Accepted (2026-11-22)

**Superseded in part by [0026](0026-ui-sdk.md):** on ui-sdk's ScrollArea, which handles `type` and `scrollHideDelay` itself.

## Context

0015 built an internal ScrollArea for Table: Base UI's Root, Viewport,
Content, both Scrollbars with Thumbs and Corner, with Radix Themes' CSS and a
scoped `size`. It left out what a public one needs: Radix's `type`,
`scrollHideDelay` and `radius`.

Radix Themes 3.3's ScrollArea takes `size` (1 to 3, responsive, `1`), `radius`,
`scrollbars` (`vertical`, `horizontal`, `both` by default), `type` (`auto`,
`always`, `scroll`, `hover` by default), `scrollHideDelay` (`0`, or the
primitive's 600ms for `scroll`), `asChild` and the margin props. `className`,
`style` and the margins go to the root; `ref` and every other prop to the
viewport. A scrollbar it doesn't render leaves its axis `overflow: hidden`.

Base UI 1.9 has no `type`. A scrollbar is unmounted while its axis has nothing
to scroll, unless `keepMounted`; while mounted it carries `data-hovering`
(pointer over the root, not touch) and `data-scrolling`, which Base UI keeps
for 500ms after the last scroll event (`SCROLL_TIMEOUT`, not exported). Its
viewport is `overflow: scroll` on both axes, inline.

## Decision

- **Radix's API and prop routing.** `className`, `style`, `render` (for
  `asChild`, 0003) and the margins go to Base UI's Root; `ref` and every other
  prop to the Viewport, so a ref scrolls it and `onScroll` listens to it. With
  `render` the children still go in the viewport, as Radix's `asChild` does.
  `dir` isn't handled: Base UI reads the direction from its
  `DirectionProvider`.
- **`type` as CSS.** Each scrollbar gets `st-type-<type>`; scroll-area.css
  shows it (`opacity: 1`, `pointer-events: auto`) for `hover` on
  `[data-hovering]` or `[data-scrolling]`, for `scroll` on `[data-scrolling]`
  or `:hover` (Radix's "interacting" state), and for `auto` and `always`
  whenever it is mounted. `always` sets `keepMounted`; its thumb is hidden
  while the axis has nothing to scroll, leaving an empty track as Radix does.
  `hover` also shows while scrolling, which Radix's doesn't: keyboard
  scrolling should show where you are.
- **`scrollHideDelay` as a transition delay.** The hidden state's transition
  has `transition-delay: var(--scrollarea-scroll-hide-delay, 0ms)`; the shown
  state resets it to `0ms`, so the delay applies on the way out only. The
  component sets the variable inline on the scrollbars. Under `scroll` Radix
  counts from the last scroll event, while the attribute goes 500ms after it,
  so the variable is `scrollHideDelay - 500` (at least 0): the default 600
  becomes 100ms, and anything under 500 behaves as 500. Under `hover` it is the
  delay itself, counted from when the pointer leaves.
- **`radius`** is `data-radius` on the scrollbars, as in Radix; the size rule
  already reads `max(var(--radius-1), var(--radius-full))`.
- **A scrollbar left out clips its axis.** The viewport gets `overflow-x` or
  `overflow-y: hidden` inline over Base UI's `overflow: scroll`.
- **The viewport is a flex column and Content grows in it**, as Radix's
  viewport and its child are, so content can fill the area's height. Base UI's
  Content keeps `min-width: fit-content`, Radix's `min-width: 100%` with a
  `fit-content` width.

## Consequences

- The 500ms floor under `scroll` is Base UI's and can't be shortened without
  tracking scroll events ourselves. If Base UI exports or changes
  `SCROLL_TIMEOUT`, `baseUIScrollTimeout` in scroll-area.tsx must follow.
- Bars fade through an `opacity` transition, not Radix's keyframes, and a
  hidden bar stays mounted (with `pointer-events: none`) while its axis
  overflows; Radix unmounts it.
- Table.Root still renders a ScrollArea with the defaults; nothing changed for
  it but the flex column, which a table doesn't notice.
- The viewport takes the focus when it can scroll (0015). It has no role or
  name of its own; the docs ask for `role="region"` and a label where the area
  is a section of the page.
