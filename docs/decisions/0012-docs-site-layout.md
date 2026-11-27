# 0012. Docs site: one page per component in a sidebar shell

**Status:** Accepted (2026-11-20)

**Superseded in part by [0026](0026-ui-sdk.md):** the docs describe components built on ui-sdk.

## Context

Until now `apps/docs` was one long page exercising every component, which was
fine for checking tokens but not for reading. The model is Base UI's docs: a
centred container, the navigation on the left, a page per component with a
title, a lead, live examples in bordered frames, and an "On this page" list on
the right.

## Decision

- **Routes:** `/` (quick start), `/theming`, `/colors`, and
  `/components/<name>` for every component. The sidebar groups them as
  Overview, Layout, Typography and Components, from one list in
  `app/_components/navigation.ts`. A new page needs an entry there.
- **Shell:** `app/layout.tsx` puts a 1440px-wide centred grid inside the root
  Theme: a sticky sidebar from `sm` (768px), the page beside it, and the "On
  this page" column from `lg` (1280px). Below `sm` the sidebar becomes a top
  bar whose button opens the same list. The breakpoints match Stomme's so the
  docs look like what the components do.
- **Page pieces** live in `app/_components/docs-page.tsx` (`DocsPage`,
  `Section`, `P`, `Demo`, `CodeBlock`) and are server components. The shell's
  CSS is a CSS module, not Stomme components: sticky columns and the mobile
  menu are page chrome, and Stomme's layout props would only restate them.
- **Table of contents:** each page declares its sections once, as an `as const`
  array, and passes the array to `DocsPage` and each entry to a `Section`
  (`<Section {...toc[2]} />`). The tuple type keeps `toc[2]` defined without a
  non-null assertion, and the list renders on the server, with no layout shift.
- **Code samples are strings** written next to their examples, without syntax
  highlighting. Reading the example's own source at build time (as Base UI
  does) would keep the two in step, but needs a demo-per-file layout and a
  highlighter; worth doing when the pages grow API tables.
- The appearance toggle renders both the sun and the moon and lets CSS pick by
  the `.light`/`.dark` class next-themes sets, so the server render matches
  the client without waiting for hydration.

## Consequences

- Examples that used to sit side by side on one page are spread over the
  component pages; `/colors` and `/theming` keep the token checks (every
  scale, nested themes).
- Samples can drift from the examples beside them; keep them short.
- No prop tables yet. The `*.props.ts` definitions could generate them later.
