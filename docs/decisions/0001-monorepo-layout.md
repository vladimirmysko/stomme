# 0001. One published package in a Bun + Turborepo monorepo

**Status:** Accepted (2026-11-19)

**Superseded in part by [0026](0026-ui-sdk.md):** Stomme is built on ui-sdk, not Base UI.

## Context

Stomme is a design system on top of Base UI, in the spirit of Radix Themes. It
needs a package to publish and a place to see that package working in a real
Next.js App Router app (server components, `'use client'` boundaries,
hydration, switching dark mode without a flash).

## Decision

- Bun workspaces with Turborepo as the task runner.
- `packages/stomme` is the **only** published package. Components, tokens and CSS
  ship together, like `@radix-ui/themes`.
- `apps/docs` is a Next.js app: documentation, and the place where every
  component is exercised.
- Shared tooling lives in private packages: `@stomme/tsconfig` and
  `@stomme/eslint-config`.
- Versioning is done with Changesets; only `stomme` is released.

## Consequences

- Tokens, CSS and components can't drift apart in version. If someone needs the
  tokens without React, split a `@stomme/tokens` package out then, not before.
- The docs app consumes the built `dist`, exactly as a user would. `turbo dev`
  builds the package first and then watches it; a stale `dist` is the usual
  suspect when the docs look wrong. The editor's ESLint server can keep the old
  `dist` types after a rebuild: a new export then shows as `no-unsafe-call` /
  "could not be resolved" in the docs app while `bun run lint` passes. Restart
  the ESLint server.
- No Storybook. The docs app shows what Storybook can't: App Router and RSC
  behaviour.
