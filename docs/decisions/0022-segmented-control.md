# 0022. SegmentedControl on Base UI's ToggleGroup

**Status:** Accepted (2026-11-22)

**Superseded in part by [0026](0026-ui-sdk.md):** on ui-sdk's SegmentedControl; the ToggleGroup workarounds are gone, and arrow keys select.

## Context

Radix Themes 3.3's SegmentedControl is Radix's ToggleGroup with `type="single"`:
`SegmentedControl.Root` takes `value` / `defaultValue` / `onValueChange` (a
string), `size` (1 to 3, responsive, `2`), `variant` (`surface` by default,
`classic`), `radius`, `disabled` and the margin props; `SegmentedControl.Item`
takes a `value` and can't be disabled on its own. The root keeps the value
itself and ignores the primitive's empty value, so pressing the selected item
keeps it selected. The items are `button`s with `role="radio"` and
`aria-checked`. Each renders a separator, then its label twice (medium and
regular, one over the other, so the width doesn't change with the weight). A
last child, the indicator, is sized by `:nth-child` to one item and moved with
`translateX` under the pressed item, up to ten items. The roving focus enters
on the pressed item.

Base UI 1.9 has `ToggleGroup` (a `div` with `role="group"`, an array `value`,
`onValueChange` with cancelable event details, `disabled`, `loopFocus`, arrow
keys and Home / End through its composite) and `Toggle` (a `button` with
`aria-pressed`, `data-pressed`, `data-disabled`). In a single-value group,
pressing the pressed toggle empties the value. Its tab stop is the first item
until the focus moves.

Base UI's RadioGroup was the other candidate: it is a radio group already, with
form and Field integration. But its arrow keys select as they move, and its
radios are `span`s beside hidden inputs; Radix's segments are buttons that
select on Space or Enter. ToggleGroup is the same primitive Radix uses.

## Decision

- **Base UI's ToggleGroup, with Radix's API.** The root holds the selected
  value in its own state (or follows `value`) and always passes ToggleGroup a
  controlled one-element array. An empty array from Base UI (the selected item
  pressed again) is cancelled; any other change goes to `onValueChange` with
  Base UI's event details, which can cancel it too. The root is generic over
  `Value extends string`, as ToggleGroup is. `multiple` and `orientation` are
  left out (the look is horizontal only); `loopFocus` and Base UI's other props
  pass through.
- **Items are radios, as in Radix.** Each Toggle gets `role="radio"` and
  `aria-checked` from the root's value through context, and `aria-pressed` is
  removed. Items take every Toggle prop but `pressed`, `defaultPressed`,
  `onPressedChange` and `disabled`; an item outside a root throws.
- **The tab stop is the selected item.** Base UI exposes no way to set its
  highlighted item, so the root moves focus that comes from outside the group
  and is `:focus-visible` (keyboard focus) to the selected item, as Radix's
  roving focus does. Focusing it makes it Base UI's highlighted item, and so the
  tab stop. Clicks focus the item clicked.
- **Radix's markup and CSS on Base UI's attributes.** `[data-state='on']`
  becomes `[data-pressed]`, `[disabled]` becomes `[data-disabled]`. The size
  utility, scoped to `.st-SegmentedControlRoot`, sets the height, font size and
  letter spacing and the variables the labels and indicator read.
- **Icons are centred and spaced.** Each copy of the label is a centred flex
  row with the size's gap. Radix puts the gap on the label, where it only
  separates the two copies, and its copies are inline, so an icon sits on the
  text's baseline, too high, and touches the text without a space.
- **The indicator moves with logical insets.** Its width is
  `100% / --segmented-control-item-count` and its `inset-inline-start` is
  `index × 100% / count`, both set by the same `:nth-child` rules as Radix's.
  It transitions `inset-inline-start` instead of `transform`, so it follows
  the items right to left too (Radix's `translateX` doesn't). The item corners
  use logical radii for the same reason.
- **Tokens.** `--segmented-control-transition-duration`,
  `--segmented-control-indicator-background-color` (the background, or
  `gray-a3` in dark appearance, through the 0004 switches) and Radix's
  `--tab-active-*` / `--tab-inactive-*` spacing go in tokens/base.css; a future
  Tabs uses the `--tab-*` ones too.

## Consequences

- Every SegmentedControl is a client component.
- No form or Field integration, as in Radix: ToggleGroup has no `name` or
  hidden input. A form that needs the value sets a hidden input from
  `onValueChange`.
- More than ten items get no count, so the indicator is as wide as the
  control. The rules can be extended if that ever matters.
- The indicator's slide is a layout transition, not a composited one. For a
  100ms move of one absolutely positioned element that costs nothing visible.
- The focus redirect relies on `:focus-visible` being set before `focus`
  handlers run, which holds in current browsers. If it didn't, keyboard focus
  would land on Base UI's first item, as without the redirect.
- `aria-pressed` is overridden through Base UI's prop merging (later props win,
  `undefined` included). If Toggle stops letting its own props be overridden,
  the items would expose both radio and toggle semantics; the tests check it.
