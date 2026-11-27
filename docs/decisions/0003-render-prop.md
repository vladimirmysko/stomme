# 0003. Composition through Base UI's `render` prop

**Status:** Superseded by [0026](0026-ui-sdk.md) (2026-11-27). Composition is still through `render`, now ui-sdk's; Stomme's own elements use `renderElement`.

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
- `useRender` calls `useRef` internally (through `useMergedRefs`), but only when
  `document` exists, so a stateless component that uses it can still be a server
  component. The layout components rely on that; see
  [0006](0006-layout-components.md).
