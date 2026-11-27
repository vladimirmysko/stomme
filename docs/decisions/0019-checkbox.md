# 0019. Checkbox, CheckboxGroup and CheckboxCards on Base UI's Checkbox

**Status:** Accepted (2026-11-22)

**Superseded in part by [0026](0026-ui-sdk.md):** on ui-sdk's Checkbox and CheckboxGroup; the controls are buttons, and `checked="indeterminate"` replaces `indeterminate`.

## Context

Radix Themes 3.3 has three checkbox components that share a `BaseCheckbox`
(its CSS and `size` / `variant` / `color` / `highContrast` props):

- `Checkbox`: Radix's primitive Checkbox, a `button` whose `::before` is the
  box, with a thick check mark (or a dash for `checked="indeterminate"`) as the
  indicator. `size` 1 to 3 (responsive, `2`), `variant` `classic`, `surface`
  (default) or `soft`, `color`, `highContrast`, margins.
- `CheckboxGroup.Root` / `.Item`: Radix's own group primitive (roving focus,
  `name`, `required`, `orientation`, `loop`, `dir`). The root passes its size,
  variant, colour and contrast to the items through context. An item with
  children is a `Text as="label"` around the checkbox; without, the checkbox
  alone.
- `CheckboxCards.Root` / `.Item`: the same group as a `Grid` (`columns`,
  `gap`, defaulting to `repeat(auto-fit, minmax(200px, 1fr))` and `4`); each
  item is a `BaseCard` `label` with the children and a surface checkbox pinned
  to the right. `variant` is `surface` or `classic` and styles the card.

Base UI 1.9 has `Checkbox.Root` (a `span` with `role="checkbox"`, plus a
hidden `input` rendered _beside_ it, which takes the `id`, `name`, `value` and
`required`), `Checkbox.Indicator` (mounted only while ticked or
indeterminate), and `CheckboxGroup` (a `div` with `role="group"`, `value` /
`defaultValue` / `onValueChange`, and a parent checkbox through `allValues` +
`<Checkbox.Root parent>`). Both integrate with `Field` and `Form`. There is no
roving focus: every checkbox is a tab stop.

## Decision

- **A shared `BaseCheckbox`** in `components/base-checkbox/`, as BaseButton is
  (0008): the React component (Base UI's Root and Indicator with Stomme's
  classes, `size`, `variant`, `color`, `highContrast` and margins), the CSS
  (`.st-BaseCheckbox`, `.st-BaseCheckboxIndicator`) and a `size` utility
  scoped to `.st-BaseCheckbox` that sets `--checkbox-size`,
  `--checkbox-indicator-size` and `--checkbox-border-radius`. Not exported.
  Each component adds its own class (`st-Checkbox`,
  `st-CheckboxGroupItemCheckbox`, `st-CheckboxCardsCheckbox`), as in Radix.
- **Base UI's API for state.** `checked` is a boolean and `indeterminate` its
  own prop, where Radix has `checked="indeterminate"`. `onCheckedChange`
  receives Base UI's event details too. The indicator reads the state, so a
  parent checkbox's computed dash shows without help.
- **Radix's CSS, on Base UI's attributes**: `data-state` becomes
  `data-checked` / `data-unchecked` / `data-indeterminate`, `:disabled`
  becomes `[data-disabled]`. The root stays as tall as `--line-height`, so
  inside a Text it lines up with the first line. Radix's skeleton variables are
  left out until there is a Skeleton.
- **The marks are Radix Themes' 9×9 `ThickCheckIcon` and
  `ThickDividerHorizontalIcon`**, private to BaseCheckbox. They aren't Radix
  Icons, so they don't belong in `stomme/icons`, whose test compares every
  icon with its Radix Icons original.
- **Invalid is red**, as for `Field.Control` (0009): in a `Field` whose
  validation fails, an unticked surface or classic box gets a `red-a8` border,
  a soft one a red tint, and the focus ring turns `red-8`. Radix has no invalid
  state.
- **Props go where Base UI puts them.** `ref`, `render` and the rest go to the
  root `span`; `id` ends up on the hidden input (so `<label htmlFor>` works),
  which Base UI decides.
- **Groups pass their look through context**, as Radix does. Callout avoided
  context to stay a server component (0018); a group is a client component
  anyway, since Base UI's CheckboxGroup keeps state. Items take no `size`,
  `variant`, `color` or `highContrast` of their own, as in Radix.
- **`name` on the group roots** passes to every checkbox, so each ticked one
  submits its `value` under it, as Radix's does. A `Field.Root`'s `name` wins,
  as everywhere in Base UI. Radix's `required` on the group (which made _every_
  checkbox required) is left out: "at least one" is a Field validation.
  Radix's `orientation`, `loop` and `dir` go with its roving focus.
- **Items name themselves.** An item with children renders its label with an
  `id` and points the checkbox's `aria-labelledby` at it. Base UI would find
  the wrapping label by itself, but not inside a `Field.Root`, where it names
  every checkbox after the `Field.Label` (which names the group). So
  `Field.Item` (left out in 0009) is still not needed. `className`, `style`
  and the margins go to the label (or the card); everything else, `ref`
  included, to the checkbox. Radix passed margins to the checkbox.
- **`CheckboxGroup.Item` takes `parent`** (and then no `value`), for Base UI's
  parent checkbox with the root's `allValues`. Radix has none.
- **CheckboxCards**: the root is Base UI's CheckboxGroup with `st-Grid` and
  Grid's `columns` and `gap` definitions, defaulted as in Radix. Its `size`
  utility, scoped to `.st-CheckboxCardsRoot`, sets the text and the card
  padding, and repeats the checkbox's box size (from the same table) to reserve
  room for it. The checkbox gets the size through context like the group's.
  Padding and the checkbox's position are logical (`inline-start` / `-end`), so
  the checkbox sits at the start in right-to-left text; Radix pins it right.
  Disabled and hover states read `:has([data-disabled])`.
- **BaseCard** (`components/base-card/base-card.css`): Radix's card frame
  (`::before` background, `::after` border, `contain: paint`) with logical
  padding variables. Its shadows are tokens in `tokens/base.css`, with the
  `--stomme-light` / `--stomme-dark` switches (0004) for the classic ones and
  `color-mix()` without Radix's `@supports` fallback, which the baseline (0002)
  doesn't need. Only the tokens CheckboxCards uses are there; Card and
  RadioCards will add the pressed ones and Inset's variables.

## Consequences

- Every checkbox is a client component, as are the group roots.
- The DOM differs from Radix's: a `span` and a sibling `input` instead of a
  `button`. CSS written against Radix's `button` or `data-state` needs
  rewriting; Base UI's attributes are richer (`data-readonly`, `data-invalid`,
  `data-dirty`, …).
- Each checkbox in a group is a tab stop, where Radix made the group one tab
  stop with arrow keys. That is the WAI-ARIA checkbox pattern; groups of
  dozens of options get long to tab through.
- A `CheckboxGroup.Item` or `CheckboxCards.Item` label with an `aria-label` of
  its own on the checkbox is still named by its label: the explicit
  `aria-labelledby` wins. Pass `aria-labelledby` to override it.
- `:has()` drives the cards' disabled, hover and focus looks, as in Radix; in
  Firefox before 121 they don't apply (see 0009).
- `utilities.css` grows by two scoped `size` sets of three values at six
  breakpoints.
