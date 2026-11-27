# 0023. Separator on Base UI's Separator

**Status:** Accepted (2026-11-22)

**Superseded in part by [0026](0026-ui-sdk.md):** on ui-sdk's Separator, which makes it a server component again.

## Context

Radix Themes 3.3's Separator is a `span` with `orientation` (`horizontal`,
`vertical`; responsive, `horizontal` by default), `size` (`1` to `4`,
responsive, `1` by default), `color` (`gray` by default, not the Theme's
accent), `decorative` (`true` by default) and the margin props. It is
`display: block`, `accent-a6`, 1px thick and `--separator-size` long: 16px,
32px, 64px or `100%`. A decorative separator has no role; otherwise it gets
`role="separator"` but no `aria-orientation`, so a vertical one is announced
as horizontal.

Base UI 1.9's Separator is a `div` with `role="separator"`,
`aria-orientation` and `data-orientation`, from a non-responsive
`orientation`. It has no decorative mode. Its own props come before the
user's in Base UI's prop merging, so a later `role: undefined` removes the
role.

## Decision

- **Built on Base UI's Separator, rendered as a `span`** through a default
  `render={<span />}`, so it can sit in a paragraph as Radix's can. A user's
  `render` replaces it (0003).
- **A client component.** Separator has no hooks, but it removes Base UI's
  role by passing `role: undefined`, and a prop that is `undefined` is dropped
  between a server component and a client one. Rendered on the server, a
  decorative separator reached Base UI without the override and kept
  `role="separator"`; jsdom tests, which render on the client, didn't show it.
  With `'use client'` the override runs next to Base UI wherever Separator is
  used. `role="none"` would survive the boundary, but `aria-orientation`
  can't be removed that way.
- **Radix's API and CSS unchanged.** `orientation` is a `PropDef` with
  `rules` setting the width and height; `size` is a `PropDef` setting
  `--separator-size`; both scoped to `.st-Separator` (0006). `color` is always
  set as `data-accent-color`, `gray` by default, as in Radix.
- **`decorative` removes Base UI's semantics.** By default the separator gets
  `role` and `aria-orientation` set to `undefined`, so it has no role, as in
  Radix. `decorative={false}` keeps Base UI's `role="separator"` and its
  `aria-orientation`, which fixes Radix's vertical separator.
- **`aria-orientation` follows the smallest width.** Base UI gets the
  orientation as a string, or the `initial` value of a responsive one
  (`horizontal` if it has none): an attribute can't change with the viewport.
  `data-orientation` follows it too.
- **`className` and `style`** can be Base UI's functions of state (the
  orientation); they merge with Stomme's through `helpers/state-props.ts`.

## Consequences

- A non-decorative separator whose orientation changes at a breakpoint
  reports the orientation of the smallest width to assistive technology.
- `data-orientation` is set on decorative separators too; it is a styling
  hook, not semantics.
- Separator is a client component, as Base UI's own is; it adds no state or
  effects to the client.
- If Base UI ever merges its own props after the user's, the role would come
  back on decorative separators; the tests check it.
- `utilities.css` grows by two scoped sets: two orientations and four sizes,
  at six breakpoints.
