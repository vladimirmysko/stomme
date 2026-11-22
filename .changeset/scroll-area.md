---
'stomme': minor
---

Add `ScrollArea`, on Base UI's ScrollArea with the props and look of Radix Themes' Scroll Area: `size` (`1` to `3`, responsive), `radius`, `scrollbars` (`vertical`, `horizontal`, `both`), `type` (`hover`, `scroll`, `auto`, `always`), `scrollHideDelay` and the margin props. Scrolling stays native; the bars are drawn over the content. `className`, `style`, `render` and the margins go to the root; `ref` and every other prop go to the viewport, the element that scrolls. An axis without a scrollbar is clipped, as in Radix. Under `type="scroll"` the bars stay at least 500ms after scrolling stops, Base UI's scrolling timeout.
