# 0017. Badge on `useRender`

**Status:** Accepted (2026-11-22)

**Superseded in part by [0026](0026-ui-sdk.md):** Badge renders through `renderElement` instead of `useRender`.

## Context

Radix Themes 3.3's Badge is a `span` with `size` (`1` to `3`, responsive, `1`
by default), `variant` (`solid`, `soft`, `surface`, `outline`; `soft` by
default), `color`, `highContrast`, `radius`, the margin props and `asChild`. It
carries `rt-reset`, which strips the browser styles of a link or a button, and
has no hover or focus styles of its own.

Base UI 1.9 has no badge or any part that fits one: it is a styled label with no
behaviour.

## Decision

- **Built on `useRender`**, like the typography components (0007), not on a
  Base UI part. No state, so no `'use client'`: Badge is a server component and
  `src/components/server.test.tsx` covers it.
- **Radix's API and CSS unchanged.** `size` is a `PropDef` scoped to
  `.st-Badge` whose rules set the font size, line height, letter spacing,
  padding, gap and radius per step, with Radix's values (0006, 0016). `variant`
  and `highContrast` are plain classes, `color` and `radius` become
  `data-accent-color` and `data-radius`, set only when given, as in Radix and
  Avatar: without a colour the badge takes the accent of the nearest Theme or
  coloured ancestor.
- **`render` replaces `asChild`** (0003).
- **Instead of `rt-reset`**, as for Code, Kbd and Avatar, a badge rendered as
  an `a` or a `button` gets a zero-specificity `all: unset` and a
  `:focus-visible` ring. Radix has no focus ring, so a badge rendered as a link
  showed none once its browser outline was reset.

## Consequences

- Badge renders on the server and ships no JavaScript of its own.
- A badge that is a link has no hover state, as in Radix. Add one with the
  user's own CSS, or wait for a component that needs it to define one here.
- Icons in a badge keep their own size, as in Radix. A 15px Stomme icon fits
  the 16px line of size 1, so a badge with an icon is as tall as one without.
- `utilities.css` grows by one scoped `size` set of three values at six
  breakpoints.
