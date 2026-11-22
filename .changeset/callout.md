---
'stomme': minor
---

Add `Callout` (`Callout.Root`, `Callout.Icon`, `Callout.Text`), with the props and look of Radix Themes' Callout: `size` (`1` to `3`, responsive), `variant` (`soft`, `surface`, `outline`), `color`, `highContrast` and the margin props on the root; `Callout.Text` takes every Text prop and is sized by the root unless given its own `size`. Base UI has no callout, so every part is built on `useRender`, composes through `render` and runs on the server.
