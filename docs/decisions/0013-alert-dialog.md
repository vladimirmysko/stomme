# 0013. AlertDialog on a shared BaseDialog

**Status:** Accepted (2026-11-20)

**Superseded in part by [0026](0026-ui-sdk.md):** the dialog renders in place on ui-sdk's parts; the portal, its Theme and Base UI's Viewport are gone.

## Context

Radix Themes 3.3's AlertDialog is `Root`, `Trigger`, `Content`, `Title`,
`Description`, `Action` and `Cancel`. `Content` bundles the primitive's portal,
an overlay (a Theme, with the dim fill as its `::before`), a scroll area, a
scroll padding `div` and the content box; `size` 1 to 4 (responsive), `align`
(`start`, `center`), the width and height props, `maxWidth` 600px by default.
Its CSS is `_internal/base-dialog.css`, shared with Dialog. Title is a Heading
(size 5, `mb="3"`, `trim="start"`), Description a Text (`p`, size 3), and the
primitive focuses Cancel when the dialog opens.

Base UI's AlertDialog has `Root`, `Trigger`, `Portal`, `Backdrop`, `Viewport`,
`Popup`, `Title`, `Description`, `Close`, and `createHandle` for triggers
outside the Root. Every part but Root and Trigger is literally Dialog's. It
doesn't close on a press outside, and focuses the first tabbable element.

## Decision

- **Radix's API, Base UI's behaviour.** `AlertDialog.Root`, `Trigger` and
  `createHandle` are Base UI's, unchanged. `Content` assembles Base UI's
  Portal, Backdrop, Viewport and Popup the way Radix's content does. `Action`
  and `Cancel` are Base UI's Close, under Radix's names; Base UI has one Close
  for both, Radix tells them apart only for focus. Unlike Field (0009), Radix's
  names win: Base UI has no single part that matches `Content`, and its own
  anatomy would make every dialog five parts deep.
- **BaseDialog**, as in Radix and like BaseButton (0008):
  `components/base-dialog/` holds the content, title and description, the CSS
  (`.st-BaseDialog*`) and the `size` utilities, scoped to the shared
  `.st-BaseDialogPopup` since Dialog's sizes will be the same. Each part adds
  its own class too (`st-AlertDialogPopup`, …). It isn't exported; Dialog
  should be its Root, Trigger and Close over the same parts.
- **Structure.** Portal → Theme → Backdrop + Viewport → padding `div` → Popup.
  Radix's overlay `::before` becomes Base UI's Backdrop, which gives nested
  dialogs a single backdrop and has Base UI's iOS fix. The padding stays its
  own element: a scrolling flex container drops its end padding in some
  browsers. Props go to the Popup (`ref`, `render`, `initialFocus`, …) except
  `container` and `keepMounted` (Radix's `forceMount`), which go to the Portal,
  and `align`, which goes to the padding.
- **The Theme in the portal.** A portal leaves the Theme's element, and the
  tokens with it. Content renders a nested `<Theme>` inside the portal, as
  Radix does, with `display: contents` and no background. A nested Theme only
  adds an appearance class when given one, so Content passes the surrounding
  Theme's resolved appearance: `dark` inside `<Theme appearance="dark">`,
  `inherit` under a root Theme that follows the page's class. Theme gets an
  internal `useOptionalThemeContext`, not exported from the package.
- **Cancel gets the focus**, as in Radix and the WAI-ARIA alert dialog pattern:
  Content's default `initialFocus` returns the Cancel's element, which Cancel
  registers through a context, or `true` (Base UI's default) without one.
  `initialFocus` replaces it.
- **Sizes set custom properties only** (`--dialog-content-padding`,
  `--dialog-content-border-radius`), read by base-dialog.css, as Field's sizes
  do (0009). `--dialog-content-padding` is Radix's name, which its Inset reads.
  `maxWidth` defaults to 600px in the component CSS, not as a default prop, so
  a plain Content renders no width utility.
- **`align` isn't responsive**, as in Radix's prop definition (its CSS has
  breakpoints the prop can't reach). It is a class, `st-align-start` or
  `st-align-center`, on the padding.
- **Transitions, not keyframes.** Base UI's `data-starting-style` and
  `data-ending-style` with Radix's timings and easing: 200ms in, 160ms
  (backdrop) and 100ms (popup) out, `translateY(5px)` and a slight scale.
  Transitions can reverse mid-way when a dialog is reopened while closing.
  None under `prefers-reduced-motion`, as in Radix.
- **Title is an `h2`**, Base UI's default; Radix's is an `h1` (its Heading's
  default under `asChild`). Title and Description share Field's way of being a
  Heading or Text on a Base UI part, now `helpers/typography-part.ts`.
- **Trigger, Action and Cancel have no look.** As in Radix, which requires a
  child, they are behaviour; `render={<Button />}` gives them one, per 0003.

## Consequences

- An Action that starts async work closes the dialog at once. To keep it open,
  control the Root and use a plain Button with `loading`; the docs show this.
- Base UI doesn't set `aria-modal`; it makes everything outside the dialog
  inert instead.
- Content always renders a Theme element in the portal, carrying every data
  attribute, so the popup's tokens match where it was rendered, not where it
  was portalled. A Content rendered outside any Theme gets the default Theme.
- The popup's `--shadow-6` showed that `--shadow-1` to `--shadow-6` had only
  Radix's light values: in dark mode the gray alphas are light, so the dialog
  glowed white underneath. The shadows now carry Radix's dark values through
  the `--stomme-light` / `--stomme-dark` switch (0004), in Radix's
  `color-mix()` form for the 1px ring. Field's classic variant (`--shadow-1`)
  changes in dark mode with them.
- `utilities.css` grows by the four scoped `size` rules at six breakpoints.
- Dialog comes next: Base UI's Dialog Root (with `disablePointerDismissal` and
  `modal`), Trigger and Close, over BaseDialog. Radix's Inset can read
  `--dialog-content-padding`.
