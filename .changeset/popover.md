---
'stomme': minor
---

Add `Popover`, on Base UI's Popover with the parts and look of Radix Themes' Popover: `Root`, `Trigger`, `Content`, `Close` and `createHandle`. `Popover.Content` takes `size` (`1` to `4`, responsive), the width and height props (`maxWidth` 480px by default, never narrower than the trigger) and Base UI's positioning props, opening 8px below the trigger, aligned to its start. Radix's `Anchor` part is the `anchor` prop. HoverCard's popup now also carries the shared `st-PopperContent` class, which holds the panel and its entrance animation.
