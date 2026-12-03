---
'stomme': minor
---

Add `Tooltip`, on Base UI's Tooltip with the API and look of Radix Themes' Tooltip: one component that makes its child the trigger and takes `content`, `width`, `minWidth` and `maxWidth` (360px by default), Base UI's Root props (`open`, `defaultOpen`, `onOpenChange`, `disabled`, …), the trigger's `delay`, `closeDelay` and `closeOnClick`, and Base UI's positioning props, opening above the trigger, centred, 4px from the arrow's tip. The root `Theme` now holds Base UI's `Tooltip.Provider` with Radix Themes' 200ms delay, so tooltips next to each other open without it.
