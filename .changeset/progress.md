---
'stomme': minor
---

Add `Progress`, Base UI's Progress with the props and look of Radix Themes' Progress: `value` (with `min` and `max`), `size` (`1` to `3`, responsive), `variant` (`classic`, `surface`, `soft`), `color`, `highContrast`, `radius`, `duration` and the margin props. Without a `value` it is indeterminate: it fills up over `duration`, then pulses. `ref`, `render` and every other prop go to the root, a `div` with `role="progressbar"`.
