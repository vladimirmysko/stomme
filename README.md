# Stomme

A themeable design system for React, built on [Base UI](https://base-ui.com) and
[Radix Colors](https://www.radix-ui.com/colors), in the spirit of
[Radix Themes](https://www.radix-ui.com/themes).

The package, its usage and its components are described in
[packages/stomme](./packages/stomme#readme), which is also its page on
[npm](https://www.npmjs.com/package/@vladimirmysko/stomme).

## Repository

| Path                     | What                                            |
| ------------------------ | ----------------------------------------------- |
| `packages/stomme`        | The published package                           |
| `apps/docs`              | Next.js docs app, where everything is tried out |
| `packages/eslint-config` | Shared ESLint config (private)                  |
| `packages/tsconfig`      | Shared TypeScript config (private)              |

```bash
bun install
```

```bash
bun run dev
```

```bash
bun run check
```

`dev` builds the package, watches it and starts the docs at http://localhost:3000.
`check` runs formatting, lint, type checks, tests and builds, the same as CI.

## Releasing

Releases go through [Changesets](https://github.com/changesets/changesets).
Describe each change to `@vladimirmysko/stomme` with `bun run changeset`. On `main`, the
Release workflow keeps a "Version packages" pull request up to date; merging it
publishes the new version to npm with provenance and tags it on GitHub.

## License

[MIT](./LICENSE)
