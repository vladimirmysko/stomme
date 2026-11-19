# 0004. Appearance through classes, not `light-dark()`

**Status:** Accepted (2026-11-19)

## Context

Themes nest: a `<Theme appearance="dark">` inside a light page, a light one
inside that, and so on. Every colour token must resolve against the nearest
appearance.

The first version wrote each step once as `--indigo-1: light-dark(<light>, <dark>)`
and relied on `light-dark()` resolving where the token is used. In isolation the
browser does exactly that. In the docs app it broke: light cards inside a dark
page had light text. Next.js (Turbopack) runs imported CSS through its own
Lightning CSS with its own browser targets, which **polyfills** `light-dark()`
inside custom properties as
`var(--lightningcss-light, A) var(--lightningcss-dark, B)`. That pattern is
resolved where it is declared, at `:root`, so nested appearances get the root's
colours. A library can't control its users' CSS pipeline, so it can't depend on
`light-dark()` surviving.

## Decision

- `scripts/generate-colors.ts` declares each Radix Colors scale under
  `:root, .light` and again under `.dark`, with P3 overrides in the same order.
  Any element carrying an appearance class re-declares the whole scale, so the
  nearest ancestor wins. Derived tokens (`-surface`, `-indicator`, `-track`)
  live in the same blocks for the same reason.
- `<Theme appearance="light|dark">` adds that class to its element; next-themes
  adds it to `<html>`.
- The few tokens in `tokens/base.css` that differ by appearance and depend on the
  theme's gray (`--color-background`, `--color-panel-*`, …) use two switches set
  by `.light` / `.dark`: `--stomme-light` and `--stomme-dark` (one `initial`,
  the other empty). `var(--stomme-light, A) var(--stomme-dark, B)` is declared on
  every `.stomme` element, so it resolves per Theme against the inherited switch.
- Accent and gray mappings (`[data-accent-color]`, `[data-gray-color]`) alias the
  raw scales and are re-declared on every Theme, which always renders all its
  data attributes.
- The Radix `gray` scale is published as `--neutral-*`. `--gray-*` is the theme's
  gray (gray, mauve, slate, sage, olive or sand), so a Theme with
  `grayColor="gray"` nested inside a `slate` Theme still gets the real gray.
- `scripts/generate-colors.test.ts` fails if `light-dark(` appears in the
  generated tokens.

## Consequences

- Nesting works in every pipeline, at the cost of each scale appearing twice
  (plus P3), about 160 kB of uncompressed CSS for all scales. Per-colour entry
  points let apps ship only the colours they use.
- Changing appearance has to go through `<Theme appearance>` or a `.light` /
  `.dark` class. A bare `color-scheme` style doesn't switch the tokens.
- A plain `.dark` element (not a Theme) inside a light Theme switches the raw
  scales but not `--accent-*` / `--gray-*`, which were resolved on the Theme
  above. Use a nested `<Theme appearance="dark">` instead. Radix Themes has the
  same limitation.
