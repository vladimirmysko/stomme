---
'stomme': minor
---

Add `SegmentedControl`, on ui-sdk's SegmentedControl with the parts, props and look of Radix Themes' Segmented Control: `size` (`1` to `3`, responsive), `variant` (`surface`, `classic`), `radius`, `disabled`, `name` for forms and the margin props on the root, a `value` on each item. The root holds the selected value (`value`, `defaultValue`, `onValueChange`, generic over a string type); pressing the selected item keeps it selected. Items are buttons with `role="radio"` in a radio group: the selected one is the tab stop, and arrow keys select as they move. The indicator slides under the selected item, right to left too. Adds the `--segmented-control-*` and `--tab-*` tokens.
