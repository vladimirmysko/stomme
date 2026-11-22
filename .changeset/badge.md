---
'stomme': minor
---

Add `Badge`, with the props and look of Radix Themes' Badge: `size` (`1` to `3`, responsive), `variant` (`soft`, `solid`, `surface`, `outline`), `color`, `highContrast`, `radius` and the margin props. Base UI has no badge, so it is built on `useRender`, composes through `render` and runs on the server. A badge rendered as a link or button starts from no browser styles and gets a focus ring.
