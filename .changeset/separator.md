---
'stomme': minor
---

Add `Separator`, on ui-sdk's Separator with the props and look of Radix Themes' Separator: `orientation` (`horizontal`, `vertical`) and `size` (`1` to `4`), both responsive, `color` (`gray` by default), `decorative` (`true` by default) and the margin props. It renders a `span` so it fits in a paragraph, and runs on the server. A decorative separator has `role="none"`. A separator that isn't decorative has `role="separator"` and an `aria-orientation` that matches a vertical line.
