# 0008. Button on Base UI, and icons generated from Radix Icons

**Status:** Accepted (2026-11-19). The ghost-margin bullet is superseded by
[0011](0011-margin-overrides.md).

**Superseded in part by [0026](0026-ui-sdk.md):** Button is on ui-sdk's Button, and `nativeButton` is gone.

## Context

Button is the first component with behaviour, so the first built on a Base UI
component rather than on `useRender`. It follows Radix Themes 3.3: `size` 1 to 4
(responsive), `variant` (`classic`, `solid`, `soft`, `surface`, `outline`,
`ghost`), `color`, `highContrast`, `radius`, `loading` and the margin props,
with Radix's CSS. `loading` needs a Spinner and visually hidden text, so those
came along. Buttons usually carry icons, and the set has to grow over time.

## Decision

### Button

- **Base UI's `Button` underneath**, in a `'use client'` module. Base UI owns the
  behaviour: `type="button"` by default, `disabled`, `focusableWhenDisabled`,
  `nativeButton`, and `data-disabled` on whatever element renders, which is
  what Radix had to add by hand for `asChild`.
- **BaseButton, as in Radix.** `components/base-button/` holds what Button shares
  with the buttons to come (IconButton next): the React component, the variants'
  CSS (`.st-BaseButton`) and `baseButtonSizeDeclarations` (height, radius). Each
  button adds its class and a `size` scoped to it (`.st-Button:where(.st-r-size-2)`),
  through `PropDef.rules` (0007). BaseButton isn't exported.
- **Base UI's `className` and `style` functions keep working.** Stomme's classes
  and arbitrary-value styles are merged with them by `helpers/state-props.ts`,
  which every Base UI-backed component should use. `ref` is typed
  `Ref<HTMLElement>`, as in Base UI, since `render` can change the element.
- **`loading` keeps focus.** A loading button is disabled, as in Radix, and also
  `focusableWhenDisabled` unless told otherwise, as Base UI recommends for
  loading states: a click that starts loading doesn't drop focus to the body.
  The content stays laid out but hidden, repeated in a VisuallyHidden for the
  accessible name, under a centred Spinner.
- **States from Base UI's attributes.** `[data-state='open']` becomes
  `[data-popup-open]` (0002, 0007), so a Button rendered as a popover or menu
  trigger looks pressed while open.
- **Tokens that differ by appearance** (`--base-button-classic-*`,
  `--base-button-solid-*` filters) use the `--stomme-light` / `--stomme-dark`
  switch in `tokens/base.css` (0004), as `--kbd-box-shadow` does.
- **Departures from Radix.**
  - Icons grow with the button: 16px at sizes 1 and 2, 18px at 3, 20px at 4,
    times `--scaling`. Radix's Button leaves icons at their 15px; radix-ui.com
    passes these sizes to every icon by hand (`buttonSizeToIconSize` in its
    playground). Here the size utilities set `--base-button-icon-size` and
    BaseButton sizes any `.st-Icon` inside it. An icon gets that class only
    when it has no `width` or `height`, so an explicit size still wins; SVGs
    from other icon sets aren't touched.
  - BaseButton sets `box-sizing: border-box` on itself and its pseudo-elements,
    which Radix gets from its `rt-reset` class. Without it, `all: unset` leaves
    `content-box` and a pressed classic button grows by its `padding-top`. Apps
    with a global `* { box-sizing: border-box }` (the docs app has one) hide
    the difference.
  - Radix's pressed high-contrast classic button refers to two custom properties
    it never defines, so its shadow drops out. Here the pressed shadows are the
    tokens `--base-button-classic-active-box-shadow-top` / `-bottom`, used by
    both the plain and the high-contrast variant.
  - The touch-screen press outline gives way to the focus ring and to a
    disabled button, which Radix got from source order alone.
  - **Superseded by [0011](0011-margin-overrides.md):** margin props now add
    to the offset, as in Radix.
    A ghost button's negative margins are plain component CSS. In Radix a margin
    prop on a ghost button is added to the offset (`mt="2"` is
    `space-2 − padding`), through `--margin-*-override` variables that every
    margin utility reads. Stomme's margin utilities set `margin` directly, so a
    margin prop replaces the offset on its side. Matching Radix means making
    the margin `PropDef`s read override variables; not worth it for one
    variant until a second component needs it.
- **Spinner and VisuallyHidden** are public, server components (no hooks, as in
  0006). Spinner follows Radix: `size` 1 to 3, `loading`, and with children it
  covers them while keeping their size. VisuallyHidden is a class, not Radix's
  inline styles, so it works under a strict CSP.

### Icons

- **`stomme/icons`, a subpath of the one package** (0001), not the main barrel:
  hundreds of icons would slow every `import { … } from 'stomme'` in dev
  servers that don't tree-shake. It is a second tsdown entry.
- **Generated from `@radix-ui/react-icons`, committed.** `bun run icons <name…>`
  (`scripts/icons.ts`) renders each Radix icon and writes its shapes as JSX into
  `src/icons/<name>.tsx`, then rewrites `src/icons/index.ts`. Radix Icons is a
  devDependency only. The files are committed rather than git-ignored like the
  colour CSS, because TypeScript, ESLint and the docs need them before any
  build runs. `src/icons/icons.test.tsx` renders every icon next to its Radix
  original and fails on any difference, and fails if a file isn't exported.
- **Same names as Radix** (`ArrowRightIcon`, `Cross2Icon`), so migrating is an
  import path change. Files use Radix's kebab-case names.
- **The `st-Icon` class marks an icon a component may size**: one without its
  own `width` or `height`. Button is the first to use it; IconButton, Callout
  and the rest should size icons through it too.
- **Plain function components**: server-safe, `ref` as a prop (React 19), every
  `svg` attribute passed through. The `svg` is filled with `currentColor` and
  the shapes inherit it, so CSS `fill` and `color` both work.
- **Decorative by default.** An icon is `aria-hidden` unless it has an
  `aria-label` or `aria-labelledby`, when it becomes `role="img"` instead.
  Radix leaves this to the user, and most icons sit next to text.
- Radix's `color` prop isn't special-cased: it lands on the `svg` as the SVG
  `color` attribute, which sets `currentColor`, so `color="red"` still works.

## Consequences

- Adding icons is one command and a commit. Updating Radix Icons is
  `bun run icons` with no arguments, then a look at the diff.
- **Links that look like buttons are not covered.** Base UI gives a non-`button`
  element `role="button"`, and its docs say not to render links through Button.
  Radix's `<Button asChild><a href /></Button>` therefore has no equivalent
  yet. The likely answer is a link component that shares BaseButton's classes
  without Base UI's button behaviour; it needs its own decision.
- Every Base UI-backed component will be a client component. Static ones
  (Spinner, VisuallyHidden, icons) stay server components; the server test
  covers them.
- `utilities.css` grows by the scoped `size` sets of Button and Spinner, about
  17 kB raw over six breakpoints, to about 230 kB.
