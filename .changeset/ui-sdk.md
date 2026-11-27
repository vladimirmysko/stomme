---
'stomme': minor
---

Build on ui-sdk (`@ui-sdk/react` and `@ui-sdk/core`) instead of Base UI. Components keep Radix Themes' props and look; behaviour and state now come from ui-sdk. Change callbacks get `(value, details)`, where `details.cancel()` stops the change. Checkbox, Radio, Switch and their cards render `button`s, as Radix's do. `AlertDialog` renders in place, in the top layer, so it keeps its Theme without a portal: `createAlertDialogController` replaces the handle, and Action and Cancel report `confirm` and `cancel` as the closing `returnValue`.
