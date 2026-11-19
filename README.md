# Stomme

A themeable design system for React, built on [Base UI](https://base-ui.com) and
[Radix Colors](https://www.radix-ui.com/colors), in the spirit of
[Radix Themes](https://www.radix-ui.com/themes).

> Early work in progress: tokens and `<Theme>` are in place; components come next.

## Usage

```bash
npm install stomme
```

```tsx
// app/layout.tsx
import { Theme } from 'stomme';
import 'stomme/styles.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Theme accentColor="indigo" grayColor="auto" radius="medium" scaling="100%">
          {children}
        </Theme>
      </body>
    </html>
  );
}
```

Dark mode follows a `light` / `dark` class on any ancestor (for example from
[next-themes](https://github.com/pacocoursey/next-themes) with
`attribute="class"`), or set `appearance` on a `<Theme>`. Themes nest: an inner
`<Theme>` inherits everything it doesn't override.

To ship only some colours, import `stomme/tokens/base.css` and the scales you use
(`stomme/tokens/colors/indigo.css`, `stomme/tokens/colors/slate.css`, …) instead
of `stomme/styles.css`.

## Repository

| Path                     | What                                            |
| ------------------------ | ----------------------------------------------- |
| `packages/stomme`        | The published package                           |
| `apps/docs`              | Next.js docs app, where everything is tried out |
| `packages/eslint-config` | Shared ESLint config (private)                  |
| `packages/tsconfig`      | Shared TypeScript config (private)              |
| `docs/decisions`         | Why things are the way they are                 |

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
`check` runs formatting, lint, type checks, tests and builds, the same as CI should.

## License

MIT
