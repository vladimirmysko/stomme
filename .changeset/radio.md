---
'stomme': minor
---

Add `Radio`, `RadioGroup` (`RadioGroup.Root`, `RadioGroup.Item`) and `RadioCards` (`RadioCards.Root`, `RadioCards.Item`), with the props and look of Radix Themes' components of those names, on Base UI's Radio and RadioGroup: `size` (`1` to `3`, responsive), `variant`, `color`, `highContrast` and the margin props, plus `columns` and `gap` on `RadioCards.Root`. The roots hold the value (`value`, `defaultValue`, `onValueChange`, `name`) and are one tab stop with arrow keys; a `Radio` must be inside a `RadioGroup.Root`. Radios in a failing `Field` turn red.
