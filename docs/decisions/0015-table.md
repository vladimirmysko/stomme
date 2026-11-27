# 0015. Table on Base UI's ScrollArea

**Status:** Accepted (2026-11-21)

**Superseded in part by [0026](0026-ui-sdk.md):** Table's ScrollArea is ui-sdk's.

## Context

Radix Themes 3.3's Table is `Root`, `Header`, `Body`, `Row`, `Cell`,
`ColumnHeaderCell` and `RowHeaderCell`: plain `table` markup with classes.
`Root` is a `div` holding Radix Themes' own ScrollArea holding the `table`, so a
wide table scrolls sideways inside its frame. Root takes `size` (1 to 3,
responsive, `2` by default), `variant` (`surface`, `ghost` by default), `layout`
(`table-layout`, responsive, on the `table`) and the margin props. Row takes
`align` (vertical, responsive); the cells take `justify` (responsive), the
width props and the padding props.

Base UI has no table: tables need no behaviour. It has a ScrollArea (Root,
Viewport, Content, Scrollbar, Thumb, Corner) with the same job as Radix's
primitive.

## Decision

- **Radix's API and markup**, with `render` for `asChild` (0003). Every part
  renders its element through `useRender`.
- **Only `Table.Root` is a client component.** It is the one part with state,
  the scroll area, so it lives in its own `'use client'` module
  (`table-root.tsx`). Header, Body, Row and the cells are server components, as
  the layout components are (0006); `server.test.tsx` covers them. The
  namespace (`table.parts.ts`) re-exports both modules without a directive, as
  Field's does (0009), so `Table.Root` works from a server component and the
  rows inside it render on the server.
- **ScrollArea on Base UI**, internal for now (made public by 0021): `components/scroll-area/`
  renders Base UI's Root, Viewport, Content, both Scrollbars with Thumbs, and
  Corner, with Radix's CSS (`.st-ScrollArea*`) and a scoped `size` for the bar
  thickness. It isn't exported. A public ScrollArea needs Radix's `type`,
  `scrollHideDelay` and `radius`, which Base UI expresses differently; it
  deserves its own decision and docs page. Differences from Radix's:
  - Visibility is Radix's default `type="hover"` only: a bar shows while Base
    UI marks it `data-hovering` or `data-scrolling`, through an `opacity`
    transition, not keyframes. Base UI unmounts a bar while there is nothing
    to scroll on its axis.
  - The scrollbar margins read `--scrollarea-scrollbar-*-margin-*` with
    `space-1` as the fallback, instead of declaring the variables on the
    Theme. Setting them anywhere above still works. The `-left` / `-right`
    ones are applied as inline-start / end, so they flip in right-to-left text
    (0009).
  - Base UI's Viewport takes the focus (`tabIndex` 0) when there is anything to
    scroll, so a keyboard user can scroll a wide table. The focus ring is a
    positioned sibling of the viewport, as in Radix, so it is painted over the
    cells.
- **The `table` sits in a `div`, not in Base UI's Content directly.** Content
  sets `role="presentation"`, which on a `table` would remove its semantics.
  The `div` is Content (at least the viewport's width, wider when the table
  can't shrink), as Radix wraps the viewport's children in a `div`.
- **Accessible names go to the `table`.** `aria-label`, `aria-labelledby` and
  `aria-describedby` on `Table.Root` are moved to the `table`; Radix leaves
  them on the frame, where they name nothing a screen reader announces as a
  table. Every other prop, `ref` and `render` go to the frame, as in Radix.
- **Sizes set custom properties only** (`--table-border-radius`,
  `--table-cell-padding-y`, `--table-cell-padding-x`,
  `--table-cell-min-height`, `--table-font-size`, `--table-line-height`), on
  the root, read by table.css (0009, 0013). Radix writes the font size in the
  size rule itself, and the padding as one shorthand, `--table-cell-padding`.
  Split in two, the inline padding can be read on its own by the edge columns.
- **`trim` on the root, Stomme's addition.** Radix has no way to drop the
  padding outside the first and last columns but per cell, or inside its
  Inset. A ghost table often has to line up with the text around it, so
  `trim` (`normal`, `start`, `end`, `both`, responsive, as Text's `trim` names
  them) sets `--table-cell-padding-start` / `-end` to `0px`, and `normal` sets
  them to `initial`. The first and last cell of every row read
  `padding-inline-start: var(--table-cell-padding-start,
var(--table-cell-padding-x))` and the `-end` counterpart. The root resets
  both variables to `initial`, so a nested table doesn't inherit its parent's
  trim; unlayered CSS on a root can still set any length. Padding props on a
  cell are utilities and win over the trim. The edges are the
  first and last cells of each row in the markup (`:first-child`,
  `:last-child`). A cell spanning columns counts; but in a row below a
  `rowSpan` cell, the first cell in the markup sits in a later column and is
  trimmed anyway. Such a cell needs its own `pl` / `pr`.
- **Rows through variables.** As in Radix, a cell draws its row's rule and fill
  from `--table-row-box-shadow` and `--table-row-background-color`; the
  surface header and the last body row change the variables.
- **Logical alignment.** The table is `text-align: start`, and `justify` maps
  `start` / `center` / `end` to the same `text-align` values (`st-r-ta-*`,
  sharing `center` with Text's `align`). Radix maps them to `left` / `right`.
  Row `align` becomes `vertical-align` (`top`, `middle`, `bottom`,
  `baseline`) as `st-r-va-*`; `layout` is `st-r-tl-*`, on the `table`.
- **No Inset rules.** Radix pads the first and last cells by Inset's padding
  inside an Inset; Stomme has no Inset yet. It should add them when it does.

## Consequences

- A page with a Table ships Base UI's ScrollArea JavaScript and hydrates the
  root, even when the table never overflows. Rows and cells stay server
  output.
- Making ScrollArea public is a matter of props and docs; its CSS and size
  utilities are already the ones it would use.
- `utilities.css` grows by the scoped `size` sets of Table and ScrollArea and
  the `va` and `tl` props at six breakpoints, a few kilobytes raw.
