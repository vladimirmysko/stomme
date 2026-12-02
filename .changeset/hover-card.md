---
'stomme': minor
---

Add `HoverCard`, on Base UI's Preview Card with the parts and look of Radix Themes' Hover Card: `Root`, `Trigger`, `Content` and `createHandle`. `HoverCard.Trigger` waits 200ms before opening and 150ms before closing (`delay`, `closeDelay`). `HoverCard.Content` takes `size` (`1` to `3`, responsive), the width and height props (`maxWidth` 480px by default) and Base UI's positioning props, opening 8px below the trigger, aligned to its start. Popups now carry their Theme into the portal through a shared `st-PortalTheme` element.
