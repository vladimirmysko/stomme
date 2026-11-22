---
'stomme': minor
---

Add right-to-left support that survives bundlers. Stomme now reads the text direction from the nearest `dir` attribute through a new `--stomme-rtl` token (`0` or `1`) instead of `:dir()`, which Lightning CSS and Next.js lower to a list of `:lang()`s. `Theme` takes `dir` (`ltr` or `rtl`): it sets the attribute and Base UI's `DirectionProvider`, nested Themes inherit it, and dialogs carry it into their portal. Button's optical icon alignment now measures from the right in right-to-left text, and `Switch` is mirrored there.
