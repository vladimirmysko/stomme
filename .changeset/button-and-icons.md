---
'stomme': minor
---

Add `Button`, built on ui-sdk's Button with the props of Radix Themes (`size`, `variant`, `color`, `highContrast`, `radius`, `loading` and the margin props); a loading button stays focusable, and `render={<a href />}` makes a link that a disabled button keeps from navigating. Add `Spinner` and `VisuallyHidden`. Add `stomme/icons`: icons from Radix Icons under the same names (`ArrowRightIcon`, `BookmarkIcon`, …), hidden from assistive technology unless labelled and sized to the Button they sit in. New tokens `--base-button-*` and `--spinner-*`.
