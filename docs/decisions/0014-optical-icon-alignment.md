# 0014. Optical alignment of icons in Button

**Status:** Accepted (2026-11-20).

**Superseded in part by [0026](0026-ui-sdk.md):** Button is on ui-sdk's Button.

## Context

Radix Icons are drawn on a 15 by 15 grid, and the drawing rarely fills it: of
the 318 icons, the empty space beside the drawing runs from 0 (`gear` is 0.65)
to 6 units (`chevron-right` on its left). In a Button the padding is measured
to the icon's frame, so `<BookmarkIcon /> Save` looks padded by `space-3 +
3.2px` on the left and `space-3` on the right, and a trailing chevron looks
further from the edge than the text on the other side. Radix Themes leaves it
so.

The amount differs too much per icon for one constant, and per side: a
chevron-right is 6 units from the left edge and 4.25 from the right.

## Decision

- **Each icon knows its insets.** `scripts/icon-bounds.ts` measures the ink of
  the shapes `scripts/icons.ts` already extracts: path end points and the
  x-extrema of cubic curves (roots of the derivative, not the control hull,
  which overshoots), rects and circles, under `matrix()` and `rotate()`. That's
  everything Radix Icons use (absolute `M L H V C Z`); anything else throws, as
  the extractor does. The generator writes the result into each icon
  (`<Icon insets={{ left: 6, right: 4.25 }}>`), in grid units rounded to a
  hundredth. `icons.test.tsx` recomputes them, so a stale icon fails.
- **Icons carry them as inline custom properties**, `--icon-inset-left` and
  `--icon-inset-right`, merged under the user's `style`. The alternatives were
  a generated CSS rule per icon (exact, but `components.css` grows with every
  icon in the set, used or not) or classes for quantised values (about 60
  rules, and an odd class vocabulary). Inline properties are exact, need no
  CSS per icon and work for any icon added later. The cost is under a CSP that
  blocks inline styles; see Consequences.
- **Button pulls an icon at either end into the padding** with a negative
  `margin-inline-start` / `-end` of `icon size × inset / 15`. A negative margin
  on the icon is the same as less padding on that side, and leaves the padding
  itself (and the ghost variant's offset, 0011) alone. In right-to-left text the
  drawing isn't mirrored, so the start reads the right inset. The first version
  asked `:dir(rtl)`, which bundlers lower to a list of `:lang()`s; it now reads
  `--stomme-rtl` from the nearest `dir` attribute (0025).
- **Which end holds an element is decided in React**, by `edgeElements`
  (`helpers/edge-elements.ts`): CSS can't, since `:first-child` skips text
  nodes and in `<Icon /> Save` the icon is both first and last element. It
  looks through fragments and skips `null`, booleans and whitespace-only text,
  and a lone child counts as neither end. Button adds `st-starts-with-element`
  / `st-ends-with-element`; the CSS then applies only to `.st-Icon` children,
  so a leading `Kbd` or `span` is untouched. A loading button's content sits in
  `.st-BaseButtonContent` (`display: contents`), so the rules reach one level
  down too, and the button keeps its size while loading.
- **Only the padding, not the gap.** The gap between icon and label stays
  measured to the frame. Radix's gaps were tuned with the frame in them;
  tightening them too would change every button's rhythm, and wasn't asked
  for.
- **Button only.** IconButton centres its icon in a fixed square, where the
  insets don't change the padding. Field slots and future components (menu
  items, callouts) can read the same properties when they need to.

## Consequences

- Buttons with icons get narrower by the icons' empty space: up to 6.4px for a
  leading chevron-right at size 2. Layouts sized around Radix's buttons shift by
  that much.
- Every Stomme icon renders a `style` attribute. Under a CSP without
  `'unsafe-inline'` for styles, server-rendered icons lose it and fall back to
  no adjustment (the CSS defaults to 0); nothing breaks. Arbitrary-value props
  (0006) and Base UI's positioning have the same dependency.
- Only Stomme's icons without their own `width` or `height` are aligned: the
  rule needs the rendered size, which is `--base-button-icon-size` only for
  `.st-Icon`. SVGs from other sets keep their frame.
- Edge detection sees the React children, not the DOM. A component at an end
  that renders nothing, or an icon wrapped in another element, can misplace or
  skip the adjustment.
- New icons get their insets from `bun run icons`; an icon that uses a path
  command or shape Radix doesn't yet use makes the generator throw until
  `icon-bounds.ts` learns it.
