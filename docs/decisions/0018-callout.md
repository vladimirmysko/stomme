# 0018. Callout on `useRender`, sized without context

**Status:** Accepted (2026-11-22)

**Superseded in part by [0026](0026-ui-sdk.md):** Callout renders through `renderElement` instead of `useRender`.

## Context

Radix Themes 3.3's Callout has three parts. `Callout.Root` is a `div` with
`size` (`1` to `3`, responsive, `2` by default), `variant` (`soft`, `surface`,
`outline`; `soft` by default), `color`, `highContrast`, the margin props and
`asChild`. `Callout.Icon` is a plain `div`. `Callout.Text` is a Text rendered
as a `p`, whose size the root passes down through React context: text size `2`
in callouts of size 1 and 2, `3` in size 3. Its own `size` replaces that. The
context makes Radix's Callout a client component.

Base UI 1.9 has no callout or any part that fits one: it is a styled box with
no behaviour.

## Decision

- **Every part is built on `useRender`**, like Badge (0017) and the parts of
  Table inside the table (0015), and composes through `render` (0003).
  `Callout.Text` renders Stomme's Text with `render={<p />}` by default and
  takes every Text prop. The parts are exported as the `Callout` namespace, as
  Table's are.
- **No context: the root's size reaches the text through custom properties.**
  The scoped `size` utility of `.st-CalloutRoot` sets the gaps, padding and
  radius with Radix's values (0006), and also `--callout-icon-height` (as in
  Radix) and `--callout-text-font-size`, `-line-height` and
  `-letter-spacing`. `.st-CalloutText` reads them in the components layer:
  `font-size` directly, and `--line-height` / `--letter-spacing`, which Text
  already turns into its line height and letter spacing (0007). A `size` on
  `Callout.Text` is a Text utility in the later utilities layer and wins, as
  Radix's prop does. Responsive sizes on the root work at every breakpoint with
  no JavaScript. With no state and no context, Callout is a server component;
  `src/components/server.test.tsx` covers it.
- **Radix's CSS otherwise unchanged**, including the grid that puts the icon in
  the second-to-last column and everything else in the last. One departure:
  `text-align: start` instead of `left`, so a callout follows right-to-left
  text, as Blockquote's bar does (0007).

## Consequences

- Callout ships no JavaScript of its own and works inside server components.
- The root's text step is inherited by custom properties, so it reaches a
  `Callout.Text` nested at any depth inside the root (in a Flex, say), not only
  a direct child. Radix's context reached it too. A `Callout.Text` outside any
  callout has the properties unset: it inherits its font size and gets the
  default line height, like a Text without `size`.
- A responsive `size` on `Callout.Text` that skips `initial`
  (`size={{ md: '4' }}`) keeps the root's step below `md`. In Radix it replaced
  the root's size entirely and fell back to the inherited font size.
- Icons keep their 15 by 15 frame: the optical insets of 0014 aren't applied
  to `Callout.Icon`. The icon sits in its own column after the padding, and the
  usual callout icons (`info-circled`, `exclamation-triangle`) nearly fill
  their frame. Revisit if an icon with a lot of empty space looks misplaced.
- Callout has no `role`. A callout that appears in response to an action needs
  `role="alert"` from the user, as in Radix; the docs page says so.
- `utilities.css` grows by one scoped `size` set of three values at six
  breakpoints.
