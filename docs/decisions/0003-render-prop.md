# 0003. Composition through Base UI's `render` prop

**Status:** Accepted (2026-11-19)

## Context

Radix Themes composes with `asChild`. Base UI composes with a `render` prop that
takes an element or a function of `(props, state)`.

## Decision

Every Stomme component composes through `render`, including the ones Stomme
builds itself (Theme, and later Box, Flex, Text, …). They use Base UI's
`useRender` so the behaviour, ref handling and prop merging match Base UI's own
components exactly.

## Consequences

- One composition model across the whole system; no `asChild` / `render` mix.
- Users migrating from Radix Themes rewrite `asChild` usages:
  `<Button asChild><a /></Button>` becomes `<Button render={<a />} />`.
- `useRender` calls `useRef` internally (through `useMergedRefs`), so a component
  that uses it can't be a server component even if it has no state. Layout
  primitives that should render on the server will need a different path;
  decide when building them.
