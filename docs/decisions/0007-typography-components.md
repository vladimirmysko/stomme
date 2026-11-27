# 0007. Typography components on the layout machinery

**Status:** Accepted (2026-11-19)

**Superseded in part by [0026](0026-ui-sdk.md):** the typography components render through ui-sdk's `renderElement`.

## Context

Text, Heading, Blockquote, Code, Em, Kbd, Link, Quote and Strong follow Radix
Themes 3.3: the same props, defaults and CSS. Base UI has no typography
components, so they are built on `useRender`, like the layout components.

Three things didn't fit the existing `PropDef`:

1. `size` sets several properties to different values (`font-size`,
   `--line-height`, `--letter-spacing`), and each component maps the steps
   differently: Heading has tighter line heights, Code and Kbd shrink the font.
2. `trim` (leading trim) styles `::before` and `::after`.
3. `wrap` sets `white-space` for some values and `text-wrap` as well for others.

## Decision

- **`PropDef.rules`.** An optional function from a listed value to
  declarations by selector, where `&` is the utility class (`'&'`,
  `'&::before'`). It replaces `properties` and `token` for listed values;
  arbitrary values still use `properties`. The generator writes one rule per
  selector, and still fails if two definitions give one selector different
  declarations. Hand-writing these rules per breakpoint was the alternative;
  it would duplicate the breakpoints and break the one-definition rule of 0006.
- **`size` is scoped per component** (`.st-Text:where(.st-r-size-3)`), through
  `sizePropDef(scope, declarations)`. Blockquote and Link carry `.st-Text`
  and reuse Text's steps, as in Radix where they compose Text.
- **Shared props** (`weight`, `align`, `trim`, `wrap`) live in
  `src/props/typography.props.ts` and give unscoped classes (`st-r-weight-bold`,
  `st-r-ta-center`, `st-r-lt-both`, `st-r-tw-balance`).
- **Server components.** None of them has state or `'use client'`; they run on
  the server for the reason given in 0006, and `src/components/server.test.tsx`
  covers them.
- **No `as`.** The element comes from `render`, as everywhere (0003):
  `<Text render={<p />} />`, `<Heading render={<h2 />} />`. The default
  elements match Radix: `span`, `h1`, `blockquote`, `code`, `em`, `kbd`, `a`,
  `q`, `strong`.
- **Props that aren't responsive in Radix aren't here either.** `variant`,
  `underline`, `highContrast` and `truncate` become plain classes
  (`st-variant-soft`, `st-underline-auto`, `st-high-contrast`, `st-truncate`);
  `color` becomes `data-accent-color`, which the colour tokens already remap.
  Link and non-ghost Code always render the attribute, empty when no colour is
  given, so the accent styles apply with the Theme's accent.
- **Typography tokens** (`--default-*`, `--heading-*`, `--code-*`,
  `--strong-*`, `--em-*`, `--quote-*`) are in `tokens/base.css`, with Radix's
  values. The Theme root now reads `--default-font-size`, `--default-line-height`
  and friends, so changing a default token restyles body text too.
- **Kbd's shadow** differs by appearance. It is the `--kbd-box-shadow` token,
  declared with the `--stomme-light` / `--stomme-dark` switch of 0004, not a
  `.dark` selector.
- **Base UI's attributes, not Radix's.** Radix styles an open trigger with
  `[data-state='open']`; Base UI marks it `[data-popup-open]`, so Kbd and Link
  use that (0002).
- **Smaller departures from Radix.** Blockquote's bar uses logical properties
  (`border-inline-start`), so it flips in right-to-left text. The `color-mix()`
  fallbacks are gone, since it is in the browser baseline. Code that is a link
  or a button gets a focus ring. Instead of Radix's `.rt-reset` class, Code, Kbd
  and Link reset browser styles only when they render an `a` or a `button`,
  with a zero-specificity `all: unset`.

## Consequences

- A component can now express any per-value CSS through `rules` without
  touching the generator. Keep using `properties` + `token` when every property
  takes the same value: those rules are easier to read in the definition.
- `utilities.css` grows by about 50 kB raw, to about 215 kB (five scoped
  `size` sets and the shared typography props, at six breakpoints).
- `truncate` only works on a block or inline-block element, as in Radix: a
  truncated Text usually needs `render={<p />}` or a `display` from its parent.
- An explicit `wrap` beats `truncate`, because utilities come after
  components (0002).
