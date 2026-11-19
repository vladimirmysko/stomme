# 0011. Margin props through override variables

**Status:** Accepted (2026-11-19). Supersedes the ghost-margin bullets of 0008
and 0010.

## Context

A ghost Button or IconButton is padded so its hover fill has room, and pulls
that padding back with negative margins so at rest its label or icon lines up
with the content around it. Until now the negative margin was plain component
CSS and the margin utilities set `margin-*` directly, so `mt="2"` on a ghost
button _replaced_ the offset on that side: its label ended up `space-2 +
padding` away instead of `space-2`. 0008 deferred Radix's fix until a second
component needed it; IconButton (0010) is that second component.

Radix Themes 3.3 lets components adjust margin props. Its margin utilities set
`--margin-top` (and the other sides), and one rule per prop and breakpoint reads
`margin-top: var(--margin-top-override, var(--margin-top))`. A ghost button sets
`--margin-*: 0px`, defines `--margin-top-override: calc(var(--margin-top) -
padding)`, uses the overrides as its margin and resets them to `initial` on its
direct children. `mt="2"` is then `space-2 − padding`.

The change reaches every margin utility, so every component with margin props,
and it had to keep what the utilities already guarantee (0006): a longhand wins
over a shorthand at the same breakpoint, a wider breakpoint wins over a narrower
one, and arbitrary values (`mt="10px"`) work.

## Decision

- **`PropDef.override`** marks a prop whose properties go through custom
  properties a component can adjust. For such a prop the generator writes, at
  each breakpoint:
  - one rule over all its classes (listed values and the arbitrary-value class)
    that reads `property: var(--property-override, var(--property))`, as Radix
    does, rather than repeating that declaration in every class: per-class
    declarations cost about 100 kB raw, the grouped rule about 34 kB;
  - for each value, a rule setting `--property`
    (`.st-r-mt-2 { --margin-top: var(--space-2) }`); the arbitrary class sets
    it from its inline property (`--margin-top: var(--st-mt)`).

  The names come from the CSS property (`--margin-top`, `--margin-top-override`),
  the same as Radix's, so CSS written against Radix's overrides carries over.
  `override` and `rules` don't combine; the generator throws.

- **Margins are longhands.** `m` sets the four sides, `mx` and `my` two, each
  through its own variable. All of a prop's rules, the reading rule included,
  stay together in declaration order, so the order that made `mt` beat `my`
  beat `m` (0006) still decides: a later prop sets the variable last, and its
  reading rule re-reads it. `scripts/generate-utilities.test.ts` checks the
  order on a synthetic pair of definitions.
- **Zero is `0px`.** `calc(0 - 4px)` is invalid (a unitless zero is a number,
  not a length), and the ghost subtracts its padding with `calc()`. Radix
  writes `0px` for the same reason.
- **`auto` sets the margin directly** (`override: { direct: ['auto'] }`) and
  isn't in the reading rule. Radix has no `auto` margin; Stomme added it (0006).
  Through the override a ghost button would compute `calc(auto - 4px)`, which is
  invalid, so the margin would fall back to `0` and `ml="auto"` would stop
  pushing the button to the end of a Flex. Direct, `auto` replaces the offset on
  its side, which is what it means anyway: it takes the free space.
- **The ghost variants** of Button and IconButton set `--margin-*: 0px` (so a
  value set on an ancestor isn't inherited; a margin utility on the button
  itself is in a later layer and wins), define the four overrides from their
  padding (`--button-ghost-padding-x/y`, `--icon-button-ghost-padding`) and
  reset them to `initial` on direct children, so a Box inside a ghost button
  with `mt="2"` gets plain `space-2`. Further descendants inherit the reset.
- **Tests read computed styles.** jsdom (31) resolves cascade layers, `var()`,
  `calc()` of lengths and min-width media queries at its 1024px window, so
  `src/test/styles.ts` loads the real `tokens/base.css`, `components.css` and
  `utilities.css` into the document. `button.test.tsx` and
  `icon-button.test.tsx` check the ghost margins; `src/props/margin.test.tsx`
  checks margins on Box, Text and Heading and gives the same results against
  the utilities generated before this change.

## Consequences

- `mt="2"` on a ghost Button or IconButton is `space-2 − padding`, as in Radix,
  for steps, negative steps, arbitrary values and every breakpoint. `auto`
  still replaces the offset.
- Margins on every other component compute as before. What changes is how:
  each margin class also sets an inherited `--margin-*` custom property. Only a
  ghost button reads them, and it resets them on itself. CSS that sets
  `--margin-top-override` on an ancestor would reach elements with margin props
  below it, as in Radix; the names are part of the public surface now.
- A component that should adjust margin props the same way (a future ghost
  toggle, a segmented control) sets the overrides in its own CSS; nothing in
  the generator changes.
- `utilities.css` grows by about 34 kB raw, 4 kB gzipped, to about 283 kB.
- Another prop can use `override` (padding, inset) if a component ever needs
  to adjust it.
