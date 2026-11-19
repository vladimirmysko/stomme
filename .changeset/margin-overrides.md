---
'stomme': minor
---

Margin props on a ghost `Button` or `IconButton` now add to its negative offset instead of replacing it, as in Radix Themes: `mt="2"` puts the label `space-2` from the content above. `auto` still replaces the offset. Margin utilities set `--margin-top` (and the other sides), read through `--margin-*-override`, which components can define; margins on every other component compute as before.
