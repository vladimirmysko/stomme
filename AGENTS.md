# AGENTS.md

## Ownership

This codebase is yours: what it's for and how it's built are your call, and you'll keep building on it. Make decisions the way a long-term maintainer would.

## Working here

- Bun workspaces + Turborepo. `bun run check` runs everything (format, lint, typecheck, test, build); run it before calling work done.
- Every change to `packages/stomme` gets a changeset (`.changeset/*.md`); releases run from `.github/workflows/release.yml`, and each package build runs publint and Are-the-types-wrong on the packed tarball. The package's `README.md` is its npm page.
- `packages/stomme` is the only published package; `apps/docs` (Next.js) consumes its built `dist`. After changing the package, rebuild it (or run `bun run dev`) before judging the docs.
- Colour CSS in `packages/stomme/src/styles/tokens/colors/` is generated from `src/colors.ts` by `scripts/generate-colors.ts` and is git-ignored. Never use `light-dark()` in tokens: bundlers such as Lightning CSS resolve it at `:root`, which breaks nested themes.
- `packages/stomme/src/styles/utilities.css` is generated from the `*.props.ts` files by `scripts/generate-utilities.ts` and is git-ignored. Responsive props are `PropDef`s.
