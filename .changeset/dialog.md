---
'stomme': minor
---

Add `Dialog`, on Base UI's Dialog with the parts and look of Radix Themes' Dialog: `Root`, `Trigger`, `Content`, `Title`, `Description`, `Close` and `createHandle`. `Dialog.Content` shares AlertDialog's `size` (`1` to `4`, responsive), `align` and width and height props. It closes on a press outside unless `disablePointerDismissal` is set, and a non-modal Root (`modal={false}` or `'trap-focus'`) has no backdrop and lets presses through to the page.
