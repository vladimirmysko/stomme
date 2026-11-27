---
'stomme': minor
---

Add `Checkbox`, `CheckboxGroup` (`CheckboxGroup.Root`, `CheckboxGroup.Item`) and `CheckboxCards` (`CheckboxCards.Root`, `CheckboxCards.Item`), with the props and look of Radix Themes' components of those names, on ui-sdk's Checkbox and CheckboxGroup: `size` (`1` to `3`, responsive), `variant`, `color`, `highContrast` and the margin props, plus `columns` and `gap` on `CheckboxCards.Root`. State follows ui-sdk (`checked`, which can be `"indeterminate"` as in Radix, `onCheckedChange`), the groups take a `name` for forms, `CheckboxGroup.Item` can be a `parent` checkbox, and checkboxes in a failing `Field` turn red.
