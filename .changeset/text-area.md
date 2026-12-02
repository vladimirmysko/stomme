---
'stomme': minor
---

Add `TextArea`, Base UI's Field control rendered as a `textarea`, with the props and look of Radix Themes' TextArea: `size` (`1` to `3`, responsive), `variant` (`classic`, `surface`, `soft`), `color`, `radius`, `resize` (`none`, `vertical`, `horizontal`, `both`; responsive) and the margin props. The box takes those, `className` and `style`; `ref`, `render` and every other prop go to the `textarea`. In a `Field.Root` it is labelled, described and validated, and turns red when invalid.
