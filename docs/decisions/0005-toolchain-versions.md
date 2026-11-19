# 0005. TypeScript 6 and ESLint 10

**Status:** Accepted (2026-11-19). Revisit on every major release of these tools.

## Context

When the repo was set up, the latest releases were TypeScript 7.0 and ESLint
10.15.

- typescript-eslint 8.73 supports `typescript >=4.8.4 <6.1.0`, so type-aware
  linting doesn't run on TypeScript 7.
- eslint-config-next 16.4 pulls in eslint-plugin-react 7.37, eslint-plugin-import
  2.32 and eslint-plugin-jsx-a11y 6.10, whose peer ranges stop at ESLint 9. But
  ESLint 9 is already marked "no longer supported".

## Decision

- TypeScript `~6.0.3` everywhere. Move to 7 once typescript-eslint supports it.
- ESLint 10, despite those peer ranges. Checked by linting a file with known
  violations: `react-hooks/rules-of-hooks`, `react/jsx-key` and
  `@next/next/no-img-element` all fired. Repeat that check after upgrading any
  of these plugins.
- In `@stomme/eslint-config/next`, Next's preset comes **before** the base config.
  It sets its own parser, and the typescript-eslint parser has to win for
  type-aware rules to work.
- The library tsconfig enables `isolatedDeclarations`, which makes tsdown's
  declaration build fast and keeps the public API explicitly typed. The cost:
  exported values that can't be inferred locally need annotations, config files
  included.
