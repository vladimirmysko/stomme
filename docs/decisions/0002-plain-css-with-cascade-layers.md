# 0002. Plain CSS with cascade layers, no CSS-in-JS

**Status:** Accepted (2026-11-19)

**Superseded in part by [0026](0026-ui-sdk.md):** component states are styled from ui-sdk's data attributes, and the `ui-sdk` layer comes first in the layer order.

## Context

Customisation has to work like Radix Themes: tokens as CSS variables, settings
through `<Theme>` props that become data attributes. The CSS has to work with
React Server Components and must not fight the user's own styles or Tailwind.

## Decision

- Styles are plain `.css` files next to their components; tokens are CSS custom
  properties. No runtime styling.
- Everything is in the `stomme` cascade layer, ordered
  `stomme.tokens, stomme.base, stomme.components, stomme.utilities`. Unlayered
  user CSS always wins without `!important`.
- Default token declarations use `:where()` so they have zero specificity and any
  `[data-*]` override in the same layer wins regardless of source order.
- Component states are styled from Base UI's own data attributes
  (`data-open`, `data-disabled`, `data-starting-style`, …), not mirrored into
  classes.
- `scripts/build-css.ts` bundles the CSS entry points with Lightning CSS. Targets:
  the `color-mix()` baseline (Chrome/Edge 111, Firefox 113, Safari 16.2).
  Exports: `stomme/styles.css` (everything), `stomme/tokens.css`,
  `stomme/tokens/base.css`, `stomme/tokens/colors/<name>.css`,
  `stomme/components.css` and `stomme/utilities.css` (added in 0006).
- JS is built by tsdown in unbundle mode, so each file keeps its own
  `'use client'`. `scripts/build.ts` fails the build if a directive goes missing.

## Consequences

- Zero runtime cost, works in server components, easy to override.
- Lightning CSS rewrites the leading `@layer a, b, c;` statement into separate
  statements in the same order. The order is what matters; don't "fix" it.
- Users' bundlers process our CSS again with their own targets. Nothing in the
  CSS may depend on a feature a bundler might polyfill differently (see 0004).
