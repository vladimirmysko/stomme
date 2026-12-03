---
'stomme': minor
---

Add `Autocomplete`, on Base UI's Autocomplete in Radix Themes' manner (Radix Themes has none): `Root`, `Input`, `Slot`, `Clear`, `Trigger`, `Content`, `List`, `Item`, `Group`, `GroupLabel`, `Separator`, `Empty`, `Status`, `Row`, `Collection` and `Value`, with Base UI's `useFilter` and `useFilteredItems`. The root takes `size` (`1` to `3`, responsive) for the input and the list, with Base UI's `items`, `value`, `filter`, `mode`, `limit`, `autoHighlight`, `openOnInputClick` and the rest. The input is a `Field.Control`'s text field (`variant`, `color`, `radius`, the margin props and slots) and works inside a `Field.Root`. The content is Radix Themes' Select list, 4px below the input and at least as wide, scrolling in a ScrollArea past 384px; its `variant` (`solid`, the default, or `soft`), `color` and `highContrast` set how the highlighted item is filled. `Clear` and `Trigger` are gray ghost icon buttons sized to the field.
