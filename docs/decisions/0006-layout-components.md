# 0006. Layout components: server components with generated responsive utilities

**Status:** Accepted (2026-11-19)

**Superseded in part by [0026](0026-ui-sdk.md):** the layout components render through ui-sdk's `renderElement`, which uses no hooks at all.

## Context

Box, Flex, Grid and Container follow Radix Themes' API: layout props (`p`,
`width`, `position`, `flexGrow`, `gridArea`, …), margin props (`m`, `mx`, …) and
component props (`direction`, `columns`, `size`, …). Every one is responsive:
`p={{ initial: '2', md: '4' }}`, with breakpoints `xs` 520px, `sm` 768px,
`md` 1024px, `lg` 1280px and `xl` 1640px, mobile first.

Two questions had to be settled:

1. **Server or client.** These components wrap most of a page. 0003 says
   composition goes through Base UI's `useRender`, and noted that `useRender`
   calls `useRef`, which a server component can't.
2. **How responsive props reach CSS.** Inline styles can't express media
   queries; runtime CSS is ruled out by 0002.

## Decision

- **No `'use client'`; still `useRender`.** `useRender` only calls a hook
  (`useMergedRefs`) when `document` exists. On the server it calls none, so the
  layout components run as server components, and in a client tree they are
  ordinary components with Base UI's ref merging. `render` works in both,
  including a function `render` in a server component.
  `src/components/server.test.tsx` calls each component as a plain
  function in a Node environment, which throws if a hook runs, and the docs
  home page (a server component) uses all four.
- **Utility classes, as in Radix Themes.** Each listed value has a class
  (`p="3"` → `st-r-p-3`, `md:st-r-p-3` at a breakpoint). Any other value uses the
  prop's arbitrary-value class and an inline custom property
  (`width="50%"` → `st-r-w` + `--st-w: 50%`, `--st-w-md` at `md`). Token values
  stay out of inline styles and are easy to override from CSS.
- **One definition per prop.** A `PropDef` in a `*.props.ts` file lists the
  class stem, CSS properties, values and how they map to CSS.
  `extractProps` reads it at runtime; `scripts/generate-utilities.ts` discovers
  every exported set of definitions in `src/**/*.props.ts` and writes
  `src/styles/utilities.css` (git-ignored, like the colour tokens). Both take
  names from `utilityClass` / `utilityProperty`, so classes and CSS can't drift.
- **Cascade.** Utilities are in `stomme.utilities`, after `stomme.components`,
  so `display="none"` beats `.st-Flex { display: flex }`. Within the layer all
  rules have one class of specificity, so source order decides: base rules,
  then each breakpoint from smallest up, and inside each, definitions in
  declaration order (shorthands before longhands: `p`, `px`, `pl`).
- **Shared classes mean one thing.** Several components emit `st-r-display-*`,
  `st-r-ai-*`, … The generator fails if two definitions give the same selector
  different declarations. A definition whose meaning is component-specific is
  scoped instead: Container's `display="initial"` means `display: flex` only as
  `.st-Container:where(.st-r-display-initial)`.
- **Class names.** Components are `st-<Name>` (`st-Box`, `st-ContainerInner`),
  utilities `st-r-<stem>-<value>`, custom properties `--st-<stem>`. The Theme
  root keeps its `.stomme` class.
- **Differences from Radix Themes.** No `as` or `asChild`: use `render`
  (0003). Margin and inset also take `auto` as a token. Grid's `columns` / `rows`
  turn any whole number into `repeat(n, minmax(0, 1fr))`, not only 1 to 9.
- **CSS entry points.** `stomme/components.css` and `stomme/utilities.css` join
  `stomme/styles.css` (which imports both) for apps that pick their CSS.

## Consequences

- Layout costs no client JavaScript, and Base UI's ref and prop merging still
  apply. The price is relying on `useRender` skipping its hook without a
  `document`. That is an implementation detail of Base UI 1.9; the server test
  catches a change on upgrade. If it breaks, write a hook-free equivalent with
  `mergeProps` from `@base-ui/react/merge-props` and `React.cloneElement`.
- `utilities.css` is about 165 kB raw, 15 kB gzipped, for every value at six
  breakpoints. Unused classes can't be dropped without knowing the app's usage.
- A new responsive prop needs only a `PropDef` in a `*.props.ts` file; its CSS
  is generated on the next build or test run, and in `dev` on save.
  `scripts/generate-utilities.test.ts` checks that every value has a rule at
  every breakpoint.
- Arbitrary values are inline `style` attributes, so a strict CSP without
  `style-src 'unsafe-inline'` blocks them in server-rendered HTML. Token values
  are classes and aren't affected.
