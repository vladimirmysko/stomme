# 0020. Radio, RadioGroup and RadioCards on Base UI's Radio

**Status:** Accepted (2026-11-22)

**Superseded in part by [0026](0026-ui-sdk.md):** on ui-sdk's Radio and RadioGroup; the radios are buttons.

## Context

Radix Themes 3.3 has three radio components:

- `Radio`: a native `<input type="radio">` styled as Radix's `BaseRadio`
  (the circle is `::before`, the dot `::after`, scaled to 40%), with `size` 1
  to 3 (responsive, `2`), `variant` `classic`, `surface` (default) or `soft`,
  `color`, `highContrast` and margins. Being native, radios with the same
  `name` form a set without any wrapper; `onValueChange` reports the input's
  value.
- `RadioGroup.Root` / `.Item`: Radix's primitive RadioGroup (roving focus,
  `orientation`, `loop`, `dir`, `name`, `required`). The root passes its look
  to the items through context; an item with children is a `Text as="label"`
  around the radio, without children the radio alone.
- `RadioCards.Root` / `.Item`: the same primitive as a `Grid` (`columns`
  defaulting to `repeat(auto-fit, minmax(160px, 1fr))`, `gap` to `4`). Each
  item is a `BaseCard` _and_ the radio: there is no circle, the checked card
  gets a 2px accent outline.

Base UI 1.9 has `Radio.Root` (a `span` with `role="radio"` plus a hidden
`input` beside it), `Radio.Indicator`, and `RadioGroup` (a `div` with
`role="radiogroup"`, `value` / `defaultValue` / `onValueChange`, `name`,
`required`, `readOnly`, roving focus with arrow keys). A `Radio.Root` reads its
checked state from the group: outside one it is never checked and can't be
changed. Both integrate with `Field` and `Form`.

## Decision

- **A shared `BaseRadio`** in `components/base-radio/`, as BaseCheckbox is
  (0019): Base UI's `Radio.Root` with Stomme's classes and the `size`,
  `variant`, `color`, `highContrast` and margin props, the CSS (`.st-BaseRadio`)
  and a `size` utility scoped to `.st-BaseRadio` that sets `--radio-size`. Not
  exported. `Radio` adds `st-Radio`, `RadioGroup.Item` `st-RadioGroupItemRadio`;
  neither needs CSS of its own.
- **No indicator element.** The dot stays Radix's `::after`, shown on
  `[data-checked]`, so `Radio.Indicator` isn't used.
- **`Radio` needs a radio group**: a `RadioGroup.Root` (or Base UI's
  `RadioGroup`) around it holds the value. It has no `checked`,
  `defaultChecked`, `onValueChange` or `name` of its own. Making a standalone
  radio work would mean reimplementing the group Base UI already has, and a
  native-input Radio would leave Base UI (and its Field integration) behind.
  The group's look reaches only its `RadioGroup.Item`s, as in Radix; Radios in
  it keep their own props.
- **Radix's CSS on Base UI's attributes**: `:checked` / `data-state` become
  `data-checked` / `data-unchecked`, `:disabled` becomes `[data-disabled]`. The
  soft variant's accent focus ring and the invalid red ring go through
  `--radio-focus-color`. Radix's skeleton variables are left out, as in 0019.
- **Invalid is red**, as for Checkbox and `Field.Control`: an unchecked surface
  or classic radio gets a `red-a8` ring, a soft one a red tint and dot; an
  unchecked card gets a `red-a8` border.
- **Values follow Base UI**: the roots are generic over the value type (Base
  UI's default, `unknown`, rather than Radix's `string`), inferred from `value`
  or `defaultValue`; `onValueChange` receives Base UI's event details too.
  Items take `value: unknown`.
- **Items name themselves**, as in 0019: an item with children points its
  radio's `aria-labelledby` at its label, so it isn't named after a
  `Field.Label` (which names the group). `className`, `style` and the margins
  go to the label; everything else, `ref` included, to the radio.
- **RadioCards**: the root is Base UI's RadioGroup with `st-Grid`, Grid's
  `columns` and `gap`, `st-variant-*` and `st-high-contrast`. Its `size`
  utility, scoped to `.st-RadioCardsRoot`, sets the text, padding and radius.
  The item is Base UI's `Radio.Root` with `st-BaseCard st-RadioCardsItem` and
  takes every prop, margins included. The look is all CSS, so the root passes
  nothing down; a context exists only so an item outside a root throws, as
  CheckboxCards' does. The cards use the BaseCard tokens CheckboxCards added.
- **Left out**: Radix's `orientation`, `loop` and `dir`. Base UI's arrow keys
  move in both directions and wrap.

## Consequences

- Every radio is a client component, as are the roots.
- A `Radio` outside a radio group renders but never checks. Base UI's group
  context isn't exported, so there's no cheap way to warn about it; the docs
  and the component's comment say so.
- The DOM differs from Radix's: a `span` and a sibling `input` instead of an
  `input` (Radio) or a `button` (items and cards). In RadioCards the hidden
  inputs are grid children, but positioned out of flow, so they take no cells.
- Code written against Radix's `Radio` with a shared `name` needs a
  `RadioGroup.Root` around the radios, and the `name` and value moved to it.
- `utilities.css` grows by two scoped `size` sets of three values at six
  breakpoints.
