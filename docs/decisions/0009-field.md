# 0009. Field: Base UI's Field with Radix Themes' TextField as the control

**Status:** Accepted (2026-11-19)

**Superseded in part by [0026](0026-ui-sdk.md):** Field is on ui-sdk's Field and Input, with native validation; `Field.Validity`, `validate` and `validationMode` are gone.

## Context

Radix Themes 3.3 has `TextField.Root` (a box around an `input`) and
`TextField.Slot` (icons and buttons beside the text), and nothing for labels,
hints or errors. Base UI has the opposite: `Field.Root`, `Field.Label`,
`Field.Control`, `Field.Description`, `Field.Error`, `Field.Validity` and
`Field.Item`, unstyled, which wire up `id`s, `aria-describedby`, native
constraint validation and state attributes (`data-invalid`, `data-disabled`,
`data-focused`, `data-filled`, …), but no box or slots.

Stomme needs both, under one name. Base UI's name wins (`Field`), since the
behaviour and the anatomy come from it; Radix's TextField is what
`Field.Control` looks like.

## Decision

- **One namespace, Base UI's anatomy.** `Field.Root`, `Field.Label`,
  `Field.Control`, `Field.Slot`, `Field.Description`, `Field.Error` and
  `Field.Validity`, exported as `export * as Field` like Base UI does. Prop
  types are in the namespace too (`Field.ControlProps`), as in Radix
  (`TextField.RootProps`). Everything is in one `'use client'` module; the
  namespace file re-exports it without a directive, which works in server
  components (the docs page uses it).
- **`Field.Control` is Radix's `TextField.Root`.** It renders a box
  (`.st-FieldControl`, a `div`) holding Base UI's `Field.Control` (an `input`,
  `.st-FieldInput`) followed by its children, the slots. As in Radix:
  - `size` (1 to 3, responsive), `variant` (`classic`, `surface` by default,
    `soft`), `color`, `radius`, the margin props, `className` and `style` go to
    the box; everything else, `ref` and `render` included, goes to the input.
  - `type` is limited to the textual types; `spellCheck` is off unless set.
  - A press on the box or a slot focuses the input, with the caret at the start
    or the end depending on the slot's side; presses on buttons and links in a
    slot are left alone. It finds the input by its class, not a ref, so `ref`
    and `render` pass straight to Base UI.
  - It works without a `Field.Root`, as Base UI's `Field.Control` and `Input` do.
- **The box's `className` and `style` are plain values, not functions of
  state.** The box isn't a Base UI element and has no state of its own. The
  state is on the input as data attributes, and the box reads it with `:has()`
  (`.st-FieldControl:has(> .st-FieldInput[data-invalid])`), as Radix already
  does for focus, autofill and disabled. Rendering the box from inside Base
  UI's `render` function would hand it the state, but it would mean composing
  the user's `render` with ours; not worth it for a `className` function.
- **Sizes set custom properties only** (`--field-height`, `--field-padding`,
  `--field-slot-padding`, …, plus `font-size` and `letter-spacing`), all on the
  box, through `PropDef.rules` (0007). field.css reads them. Radix writes the
  slot padding in the size rules themselves; here that would put it in
  `stomme.utilities`, where a `size` at a larger breakpoint would beat the
  slot's own `px` at a smaller one. Read through a variable from
  `stomme.components`, the slot's padding and gap props always win.
- **Logical properties.** Radix's `margin-left`, `padding-left`,
  `border-top-left-radius` and so on become their `inline-start` / `-end`
  equivalents. Slots were already ordered with flex `order`, so in
  right-to-left text a `side="left"` slot already sat on the right in Radix,
  with its margins on the wrong side; now everything flips together. `side`
  keeps Radix's `left` / `right` names, meaning start and end.
- **Icons in slots grow with the size**, like Button's (0008): a `.st-Icon`
  without its own `width` or `height` is 16px at sizes 1 and 2 and 18px at 3,
  times `--scaling`. Radix leaves icons at 15px and its docs size them by hand.
- **Invalid is red.** Radix's TextField has no invalid state; Base UI's Field
  makes one, so a control whose input has `data-invalid` gets a red border
  (surface, classic) or fill (soft), and a red focus ring and selection.
  A disabled or read-only input is exempt, as the browser doesn't validate it.
  It uses the `red` scale directly, like `Field.Error`.
- **Label, Description and Error are Text.** They carry `.st-Text` and take
  Text's props (`size` 1 to 9, `weight`, `align`, `trim`, `wrap`, `truncate`,
  `color`, `highContrast`, margins), as Blockquote and Link do (0007), and keep
  Base UI's `className` and `style` functions through `helpers/state-props.ts`.
  Defaults: Label size 2, medium weight; Description size 2 in `--gray-a11`;
  Error size 2 with `color="red"`, so another `color` replaces it.
- **`Field.Root` is a column** with a `--space-2` (8px) gap, which keeps the
  label and hint clearly apart from the box. Its `gap` prop takes Flex's `gap`
  definition (a space step or any length, responsive) and emits the same
  shared `st-r-gap-*` classes. The default stays in field.css rather than as a
  default prop value, so a plain Root renders no utility class; the utilities
  come later in the cascade and win. Only `gap`: in a column, `gapX` / `gapY`
  would mean nothing different. Margin props too.
- **`Field.Validity` is Base UI's, unchanged**; it has no element to style.
  **`Field.Item` is left out** until Checkbox and Radio need it.
- **Focus tokens.** `--focus-1` to `--focus-12` and `--focus-a1` to
  `--focus-a12` alias the Theme's accent, as in Radix; until now only
  `--focus-8` and `--focus-a8` existed.

## Consequences

- `:has()` is in Firefox from 121, after the CSS baseline (0002, Firefox 113).
  In Firefox 113 to 120 the focus ring falls back to `:focus-within`, but the
  invalid, disabled, read-only and autofill looks of the box, and the
  squared-off corners next to a slot, don't apply. Radix has the same gap for
  all but invalid.
- A `className` function on `Field.Control` isn't accepted. Style the box by
  state from CSS, with `:has()` on the input's data attributes.
- The invalid look and `Field.Error` need the `red` scale. Apps that import
  colours one by one (`stomme/tokens/colors/*.css`) have to include red.
- `validate`, `Field.Validity`'s children and `onValueChange` are functions, so
  a field that uses them sits in a client component. Labels, descriptions,
  errors with `match` and native constraints (`required`, `type="email"`, …)
  work from a server component.
- `utilities.css` grows by three scoped `size` rules at six breakpoints,
  about 10 kB raw.
- A textarea (Radix's TextArea) should reuse this box: `.st-FieldControl`'s
  variants could move to a shared base class, as BaseButton did for Button.
