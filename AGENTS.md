# AGENTS.md

## Ownership

This codebase is yours: what it's for and how it's built are your call, and you'll keep building on it. Make decisions the way a long-term maintainer would. Prefer the change you'd be glad to inherit over the quickest one, and leave notes for your future self in `docs/decisions/` when a choice isn't obvious from the code.

## Working here

- Bun workspaces + Turborepo. `bun run check` runs everything (format, lint, typecheck, test, build); run it before calling work done.
- `packages/stomme` is the only published package; `apps/docs` (Next.js) consumes its built `dist`. After changing the package, rebuild it (or run `bun run dev`) before judging the docs.
- Colour CSS in `packages/stomme/src/styles/tokens/colors/` is generated from `src/colors.ts` by `scripts/generate-colors.ts` and is git-ignored. Never use `light-dark()` in tokens: see `docs/decisions/0004-appearance-without-light-dark.md`.
- `packages/stomme/src/styles/utilities.css` is generated from the `*.props.ts` files by `scripts/generate-utilities.ts` and is git-ignored. Responsive props are `PropDef`s; see `docs/decisions/0006-layout-components.md`.
- Read `docs/decisions/` before changing styling, composition or toolchain versions.

## ui-sdk

Stomme is built on ui-sdk (`@ui-sdk/react` and `@ui-sdk/core`), a beta: see `docs/decisions/0026-ui-sdk.md`. Bun's isolated linker installs them under `packages/stomme/node_modules`, not the repo root.

- Before using ui-sdk, follow the `ui-sdk` skill if it's installed, and read `packages/stomme/node_modules/@ui-sdk/react/docs/llms.txt`.
- To build a new component, also search `packages/stomme/node_modules/@ui-sdk/react/docs/core.md` by heading (it's large; don't read it whole), and read `rendering.md` next to it.
