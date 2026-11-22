# 0024. Switch on Base UI's Switch

**Status:** Accepted (2026-11-22)

## Context

Radix Themes 3.3's Switch is Radix's primitive Switch, a `button` with
`role="switch"` whose `::before` is the track and whose one child, the thumb,
slides along it. Props: `size` 1 to 3 (responsive, `2`: 16px, 20px or 24px
tall, 1.75 times as wide), `variant` `classic`, `surface` (default) or `soft`,
`color`, `highContrast`, `radius` and the margins. The track's colour is a
gradient wider than the track, accent on the left, transparent on the right,
whose `background-position` moves with the state, so the fill sweeps across
as the thumb moves. Its tokens (`--switch-disabled-blend-mode` and three
filters / overlays) differ by appearance.

Base UI 1.9 has `Switch.Root` (a `span` with `role="switch"`, plus a hidden
`input` rendered _beside_ it, which takes the `id`, `name`, `value`,
`uncheckedValue` and `required`) and `Switch.Thumb`. Both carry the state
attributes (`data-checked` / `data-unchecked`, `data-disabled`,
`data-readonly`, `data-invalid`, …). It integrates with `Field` and `Form`. It
is the same shape as Base UI's Checkbox, which 0019 already maps onto Radix's
look.

## Decision

- **One component, as in Radix**: `Switch` renders Base UI's Root with
  `st-SwitchRoot` and a Thumb with `st-SwitchThumb`. There is no shared base;
  nothing else draws a switch.
- **Base UI's API for state**, as for Checkbox (0019): `checked`,
  `defaultChecked`, `onCheckedChange` with Base UI's event details, `name`,
  `value`, `uncheckedValue`, `readOnly`, `required`, `inputRef`. `ref`,
  `render` and the rest go to the root `span`; `id` ends up on the hidden
  input, which Base UI decides. The ref is typed as `HTMLElement`.
- **Radix's CSS on Base UI's attributes**: `data-state` becomes
  `data-checked` / `data-unchecked` on root and thumb. `highContrast` is a
  class on the root only, and the thumb rules select through it, where Radix
  put the class on the thumb too. The root is as tall as `--line-height` in a
  Text, as Checkbox is. Radix's skeleton variables are left out until there is
  a Skeleton.
- **Sizes are a scoped `size` PropDef** on `.st-SwitchRoot` that sets
  `--switch-height` and `--switch-border-radius` (`max(radius step,
--radius-thumb)`, so the track is a pill from `medium` radius up). The width,
  thumb size and travel derive from the height in switch.css, as in Radix.
- **Tokens** (`--switch-disabled-blend-mode`,
  `--switch-high-contrast-checked-color-overlay`,
  `--switch-high-contrast-checked-active-before-filter`,
  `--switch-surface-checked-active-filter`) go in tokens/base.css with the
  0004 switches. Radix declares the surface filter twice, once under classic;
  it is one token here.
- **Pressed looks skip read-only switches.** A `span` matches `:active` even
  when disabled or read-only, where Radix's disabled `button` doesn't. The
  disabled rules already override the pressed ones; `:active` rules also carry
  `:not([data-readonly])`, so a read-only switch doesn't look pressable.
- **Left to right only, as in Radix.** Radix positions the thumb with `left`
  and `translateX` and fills the track from the left, so in RTL text a switch
  that is on has its thumb at the end and its fill at the start. Mirroring it
  needs to know the direction in CSS, and `:dir(rtl)` can't be relied on:
  Lightning CSS lowers it to a list of `:lang(ar)`, `:lang(he)`, … for any
  target without `:dir()` (Chrome before 120, Safari before 16.4), which our
  baseline (0002) and Next.js's default targets both include. The lowered rule
  ignores `dir="rtl"` and matches Arabic text set `dir="ltr"`. The same lowering
  already affects Button's `:dir(rtl)` icon inset (0014). Mirroring waits for a
  direction story for the whole library (an attribute or Base UI's
  DirectionProvider); then the root can take `scale: -1 1`, which flips the
  gradient, the thumb's start and travel and its side shadow at once.
- **Invalid is red**, as for Checkbox and `Field.Control` (0009, 0019): in a
  failing `Field`, an unchecked surface or classic track gets a `red-a8`
  border, a soft one a `red-a5` fill, and the focus ring turns `red-8`. Only an
  unchecked switch can fail `required`. Radix has no invalid state.

## Consequences

- Every Switch is a client component.
- The DOM differs from Radix's: a `span` and a sibling `input` instead of a
  `button`. CSS written against Radix's `button` or `data-state` needs
  rewriting.
- A `span` gets no `:active` from the keyboard, so Space doesn't show the
  pressed look that a mouse press does. Rendering a `button` with
  `nativeButton` brings it back, as for Radix.
- In right-to-left text the switch reads as on from the left, as in Radix.
- `utilities.css` grows by one scoped `size` set of three values at six
  breakpoints.
