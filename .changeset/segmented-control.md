---
'stomme': minor
---

Add `SegmentedControl`, on Base UI's ToggleGroup with the parts, props and look of Radix Themes' Segmented Control: `size` (`1` to `3`, responsive), `variant` (`surface`, `classic`), `radius`, `disabled` and the margin props on the root, a `value` on each item. The root holds the selected value (`value`, `defaultValue`, `onValueChange`, generic over a string type); pressing the selected item keeps it selected. Items are buttons with `role="radio"`, and keyboard focus enters on the selected one. The indicator slides under the selected item, right to left too. Adds the `--segmented-control-*` and `--tab-*` tokens.
