# 0025. Text direction from the `dir` attribute, through one inherited number

**Status:** Accepted (2026-11-22)

**Superseded in part by [0026](0026-ui-sdk.md):** ui-sdk reads the direction from `dir`, so Theme no longer renders a `DirectionProvider`, and dialogs carry nothing into a portal.

## Context

A few rules differ in right-to-left text: Button reads the other side of an
icon's insets (0014), and Switch, which Radix draws left to right, should be
mirrored (0024). Base UI's keyboard handling (arrow keys in RadioGroup and
SegmentedControl, ScrollArea's scrollbars, sliders, menus) differs too, and
reads the direction from its own React context, `DirectionProvider`, which is
left to right unless told.

The CSS way to ask is `:dir(rtl)`, and Button used it. It doesn't survive
bundling. Lightning CSS lowers `:dir()` for any target without it (Chrome
before 120, Safari before 16.4) to `:is(:lang(ae), :lang(ar), :lang(he), …)`:
a guess from the language, which ignores `dir="rtl"` and matches Arabic set
`dir="ltr"`. Our own targets (0002) include those browsers, and so do Next.js's
defaults, which reprocess our CSS for users whatever we ship. This is 0004's
lesson again: the CSS can't depend on a feature that a user's bundler might
polyfill. The unit tests didn't catch it, because the test helper bundled the
CSS without targets and jsdom supports `:dir()`.

The options:

- **`[dir="rtl"] .x` selectors.** Not lowered, but a descendant selector can't
  say "nearest": a `dir="ltr"` island inside a right-to-left page still matches.
  Undoing that with `[dir="rtl"] [dir="ltr"] .x` only goes one level deep.
- **A data attribute from a `dir` prop on Theme.** The same nearest-ancestor
  problem, and it would miss the most common setup, `<html dir="rtl">` with no
  prop.
- **Base UI's `DirectionProvider` alone.** It is React context, so CSS can't
  see it, and components would have to turn it into classes one by one, client
  components included.
- **A custom property set from `[dir]`.** Custom properties inherit, so the
  nearest `dir` wins, at any depth, wherever the attribute is: `<html>`, a
  Theme, any element.

## Decision

- **CSS reads `--stomme-rtl`**, set in tokens/base.css: `0` under
  `[dir="ltr" i]`, `1` under `[dir="rtl" i]` (the `i` because HTML attribute
  values are case-insensitive), both in `:where()` and the tokens layer.
- **It is a number, not a space toggle** like 0004's `--stomme-light` /
  `--stomme-dark`. Rules read it as `var(--stomme-rtl, 0)`, so wherever nothing
  sets it (no `dir` anywhere, or components.css without tokens) it falls back
  to left to right, with no `:root` declaration to depend on; and it works in
  `calc()`. Button picks an inset with
  `left + (right - left) × rtl`; Switch flips with `scale: calc(1 - 2 × rtl) 1`.
  A pair of space toggles would need both set somewhere, and an unset pair
  yields `A B`, an invalid value.
- **`<Theme dir="ltr|rtl">`** renders `dir` on its element, which drives the
  CSS, and Base UI's `DirectionProvider`, which drives the keyboard. Without the
  prop a Theme passes on the direction of any `DirectionProvider` above it; it
  always renders the provider, so setting `dir` later doesn't remount the
  subtree. The Theme context carries the nearest Theme-set direction, and the
  dialog's portalled Theme (0013) re-applies it, since a portal under `<body>`
  loses the Theme's element. A nested Theme without `dir` doesn't repeat the
  attribute; the DOM inherits it.
- **No `:dir()` in our CSS.** `src/styles/direction.test.tsx` fails if any
  source CSS uses it outside a comment, or if the bundled components.css has a
  `:lang()`. The test helper (`src/test/styles.ts`) now bundles with the build's
  targets (`scripts/css-targets.ts`, shared with `build-css.ts`), so tests read
  the CSS as it ships, lowerings included; the old Button rule fails its test
  under it.

## Consequences

- Direction follows the `dir` attribute only. `dir="auto"` keeps the parent's
  direction (CSS can't see the text), and the CSS `direction` property alone
  doesn't count. Both are rare in app chrome; set `dir` explicitly.
- A right-to-left app sets `dir` twice in effect: on `<html>` for the page and
  through `<Theme dir="rtl">` for Base UI, or wraps the app in Base UI's
  `DirectionProvider` itself. `<html dir="rtl">` alone gets the CSS right but
  leaves arrow keys left to right.
- A dialog opened from a subtree whose direction came from a plain `dir`
  attribute (not a Theme) takes `<html>`'s direction in its portal.
- New direction-dependent rules use the number and add a case to the tests in
  right-to-left and in a `dir="ltr"` island.
