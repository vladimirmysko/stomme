# 0010. IconButton on BaseButton

**Status:** Accepted (2026-11-19). The ghost-margin bullet and consequence are
superseded by [0011](0011-margin-overrides.md).

**Superseded in part by [0026](0026-ui-sdk.md):** IconButton's BaseButton is on ui-sdk's Button.

## Context

Radix Themes 3.3's IconButton is its BaseButton with one more class: the same
props as Button (`size` 1 to 4, responsive, six variants, `color`,
`highContrast`, `radius`, `loading`, margins), a square as tall as a Button of
the same size, and a ghost variant padded by `--icon-button-ghost-padding` and
pulled back by as much. Base UI has no icon button; its Button is the
behaviour. 0008 built BaseButton for this.

## Decision

- **IconButton is BaseButton with `.st-IconButton`**, a `size` scoped to it
  (`.st-IconButton:where(.st-r-size-2)`) and the defaults `size="2"`,
  `variant="solid"`, as Button is (0008). Behaviour, `loading`, `render`, `ref`
  and Base UI's `className` / `style` functions all come from BaseButton, so
  nothing in IconButton's own module can drift from Button.
- **Sizes set custom properties only**: BaseButton's height, radius, icon size
  and press offset, plus `--icon-button-ghost-padding` (`space-1`,
  `1.5 × space-1`, `space-2`, `space-3`, Radix's values). icon-button.css reads
  them for the square and the ghost's padding and negative margin. Same
  reasoning as Field's sizes (0009): a margin prop on the ghost, in
  `stomme.utilities`, always beats the offset in `stomme.components`.
- **Icons are 15, 18, 22 and 26px** (times `--scaling`), not Button's 16 to
  20px. radix-ui.com's IconButton page sizes them by hand to 15, 18 and 22px at
  sizes 1 to 3 and shows no size 4; 26px keeps the icon at about the same share
  of the button (22/40 ≈ 26/48). `baseButtonSizeDeclarations(size, iconSize)`
  now takes the icon size, and each button keeps its own table. As with Button,
  an icon with its own `width` or `height` keeps it.
- **No enforced label.** Radix's docs ask for `aria-label` or
  `aria-labelledby`. Requiring one in the types would reject the other valid
  ways to name it: a labelled icon (`<Cross2Icon aria-label="Close" />`, which
  becomes `role="img"`, 0008), VisuallyHidden text, `title`. A runtime warning
  can't see a name that comes from children reliably either. The JSDoc and the
  README say it instead; Stomme's icons being `aria-hidden` by default means an
  unlabelled IconButton is nameless, which axe and similar tools catch.
- **Superseded by [0011](0011-margin-overrides.md).** **A ghost IconButton's
  margin prop replaces its offset**, as on a ghost
  Button (0008). Radix adds margin props to the offset through
  `--margin-*-override` variables. 0008 deferred that "until a second component
  needs it"; IconButton is the second, but the change reaches every margin
  utility of every component, and how shorthands (`m`, `mx`) combine with the
  override, so it is its own decision rather than part of this one.
- **Icons in a button in a `Field.Slot` follow the button.** The slot's icon
  rule came later in the cascade with the same specificity, so an icon in a
  ghost button in a slot took the field's size. The slot rule now skips icons
  inside a `.st-BaseButton` (`:not(.st-BaseButton *)`, inside `:where()` so its
  specificity doesn't change). The docs page's slot buttons are IconButtons now,
  as in Radix's TextField examples.

## Consequences

- (Superseded by [0011](0011-margin-overrides.md), where margin props add to
  the offset.) A margin prop on a ghost IconButton (or Button) drops the
  negative offset on that side; to keep alignment, write the offset into the
  margin by hand.
- `utilities.css` grows by one scoped `size` set at six breakpoints, about
  7 kB raw.
- New buttons (a toggle, a segmented control's items) start from BaseButton the
  same way: a class, a scoped `size` and an icon size table.
