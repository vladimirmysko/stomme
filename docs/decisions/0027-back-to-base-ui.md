# 0027. Back on Base UI

**Status:** Accepted (2026-12-02). Supersedes 0026; 0003 and the Base UI parts
of the component records stand again.

## Context

0026 moved Stomme from Base UI 1.9 to ui-sdk (0.1.0-beta.17) for a few things
Base UI did awkwardly: a hook-free `renderElement`, direction from the page
with no provider, popups rendered in place, and a real SegmentedControl.

Two things outweigh those:

- **ui-sdk is a beta.** It was published the day before 0026 adopted it, and
  its API may still change under every component. Base UI is stable (1.x), so
  Stomme's own API, which follows its primitive's shape for behaviour and
  state, can settle before Stomme's first release.
- **Base UI is growing in a direction Stomme wants.** Its team plans to ship
  Charts. Staying on the same library keeps charts on the same primitives,
  attributes and conventions as the rest of Stomme, rather than a second
  library alongside ui-sdk.

Stomme is still unreleased (0.0.0), so going back costs no users anything.

## Decision

- **Revert the move, commit by commit**, rather than rewriting history:
  `git revert` of the eleven ui-sdk commits (`c132ebd` to `27ac2db`) on top of
  `main`. The commits that came after the move and don't depend on it (the
  `--font-weight-*` tokens, custom fonts on the Theming page) stay.
- **The code is as it was at `8d700ab`**, the last commit on Base UI: `useRender`
  for Stomme's own elements (0003, 0006), `DirectionProvider` fed from Theme
  (0025), a portalled Theme for AlertDialog (0013), SegmentedControl on
  ToggleGroup (0022), and ScrollArea on Base UI's hover and scroll states
  (0021).
- **0026 stays as a record**, marked superseded, so the reasons for and against
  ui-sdk aren't lost. The ui-sdk agent skill and `skills-lock.json` are gone;
  `.claude/skills/` is ignored entirely.

## Consequences

- We give back what 0026 gained: the workarounds it removed are back (the
  ToggleGroup value and focus handling in SegmentedControl, the undefined props
  that keep Separator a client component, Avatar's preload, the portalled
  Theme in AlertDialog). The public API is Base UI's shape again, and Field
  validates on blur again.
- If ui-sdk reaches a stable release and Base UI still lacks what 0026 wanted,
  0026's notes and commits (still in history) are a map for moving again.
- When Base UI ships Charts, build Stomme's charts on them, in the same style as
  the other components.
