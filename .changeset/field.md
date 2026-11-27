---
'stomme': minor
---

Add `Field`: ui-sdk's Field parts (`Field.Root` with a responsive `gap` and `invalid`, `Field.Label`, `Field.Description`, `Field.Error` with `match`) with Radix Themes' TextField as `Field.Control`, on ui-sdk's Input, (`size`, `variant`, `color`, `radius` and the margin props) and `Field.Slot` for icons and buttons beside the text. Validation is the browser's own: errors show once a submit finds the field invalid, or with `invalid`. An invalid control turns red. New tokens: the full `--focus-*` and `--focus-a*` scales.
