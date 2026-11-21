---
'stomme': minor
---

Add `Avatar`, on Base UI's Avatar with the props and look of Radix Themes' Avatar: `size` (`1` to `9`, responsive), `variant` (`soft`, `solid`), `color`, `highContrast`, `radius`, a required `fallback` and the margin props. The fallback stays an empty tint while the image loads, so initials don't flash. Image attributes (`src`, `srcSet`, `sizes`, `alt`, …) go to the `img`; `ref`, `render` and every other prop go to the root. `loading="lazy"` loads the image in place, hidden until it has loaded. A Stomme icon in the fallback grows with the avatar. Adds `PersonIcon` to `stomme/icons`.
