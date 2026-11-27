# 0016. Avatar on Base UI's Avatar

**Status:** Accepted (2026-11-21)

**Superseded in part by [0026](0026-ui-sdk.md):** Avatar is on ui-sdk's Avatar, which renders the `img` from the server on.

## Context

Radix Themes 3.3's Avatar is one component: `size` (1 to 9, responsive, `3` by
default), `variant` (`solid`, `soft` by default), `color`, `highContrast`,
`radius`, the margin props and a required `fallback`. Inside, it renders
Radix's primitive Root, an empty placeholder span while the image loads, the
primitive's Fallback once the image has failed, and the primitive's Image. The
fallback gets `rt-one-letter` / `rt-two-letters` when it is a string of that
length, which pick a font size. `className`, `style`, `color`, `radius` and the
margins go to the root; `ref` and every other prop go to the `img`.

Base UI 1.9's Avatar has the same three parts. Image preloads `src` through
`new window.Image()` and mounts the `img` only once it has loaded, unless
`keepMounted`, when the `img` loads in place (for `loading="lazy"`) and is
`aria-hidden` with `data-loading` / `data-error` until it has. Fallback renders
whenever the image isn't loaded.

## Decision

- **Radix's API on Base UI's parts**, in a `'use client'` module. Stomme's
  classes and arbitrary-value styles merge with Base UI's `className` and
  `style` functions through `helpers/state-props.ts` (0008).
- **The placeholder is Base UI's Fallback, emptied.** Avatar tracks the image's
  status through `onLoadingStatusChange`, as Radix does, and gives Fallback its
  `fallback` only once the status is `error` (no `src` counts). Until then
  Fallback is an empty tinted span, so initials don't flash while a photo
  loads. One element for both, where Radix renders two.
- **Props are split by what they belong to, unlike Radix.** The `img`
  attributes (`src`, `srcSet`, `sizes`, `alt`, `crossOrigin`,
  `referrerPolicy`, `loading`, `decoding`, `fetchPriority`) go to the image;
  `ref`, `render` and every other prop (`id`, `aria-*`, handlers, `data-*`)
  go to the root, the `span`. In Radix they go to the `img`, which doesn't
  exist until the image has loaded, so an `id` or a `ref` vanished whenever
  the fallback showed. `render` replaces Radix's `asChild` (0003) and also
  composes the root.
- **`loading="lazy"` means Base UI's `keepMounted`.** A preloaded image ignores
  `loading`, so Radix's (and Base UI's default) silently loads every avatar
  eagerly. With `lazy`, the `img` is mounted from the start, over the
  fallback (`position: absolute` on a `position: relative` root), and hidden
  with `opacity: 0` while `aria-hidden`: that attribute is the one Base UI
  sets in every not-yet-loaded state, including before hydration, when no
  `data-*` attribute does. `opacity` rather than `display` or `visibility` so
  the browser still lays it out and loads it. `keepMounted` isn't exposed on
  its own; nothing else needs it until the image can be rendered through
  another component (`next/image`), which needs an image `render` prop and
  its own decision.
- **Sizes set custom properties and the root's radius and letter spacing**,
  through a size `PropDef` scoped to `.st-Avatar` (0006, 0010). Radix's values,
  with two departures:
  - Sizes 6 to 9 (80, 96, 128, 160px) are multiplied by `--scaling`, as sizes
    1 to 5 are through the space scale. Radix leaves them fixed.
  - Every size sets `--avatar-fallback-two-letters-font-size`. Radix sets it
    for sizes 1 to 4 only and falls back to the one-letter size, but the
    responsive classes all sit on one element: with `size={{ initial: '1',
md: '5' }}` the size-1 value was still in force at `md`.
- **Letters are counted in code points** (`Array.from`), so an emoji is one
  letter. Radix counts UTF-16 units. Strings of three or more letters, and
  elements, keep the surrounding font size, as in Radix.
- **Icons grow with the avatar.** A Stomme icon (`.st-Icon`, 0008) in the
  fallback is half the avatar's size, at least 15px times `--scaling`: 15 to
  80px. Radix leaves sizing icons to the user.
- **As a link or button**, like Kbd: the browser styles are unset and a
  `:focus-visible` ring is drawn. Radix has neither.

## Consequences

- Every Avatar is a client component and hydrates, even one that only ever
  shows initials: Base UI's parts need state and context.
- Server HTML holds the empty tinted fallback (and, with `lazy`, a hidden
  `img`); the image or the initials appear on hydration. Radix behaves the
  same.
- Code written for Radix that puts `id`, handlers or a `ref` on Avatar expecting
  the `img` gets the root instead. The `img` itself can't be reached; nothing
  so far has needed it.
- `utilities.css` grows by one scoped `size` set of nine values at six
  breakpoints.
