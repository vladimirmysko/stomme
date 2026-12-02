# Decisions

Short records of choices that aren't obvious from the code. One file per
decision, numbered in order. When a decision is replaced, mark the old record
**Superseded by NNNN** instead of deleting it.

Each record covers: the context, the decision, and the consequences, including
what we gave up.

| #                                             | Decision                                                           |
| --------------------------------------------- | ------------------------------------------------------------------ |
| [0001](0001-monorepo-layout.md)               | One published package in a Bun + Turborepo monorepo                |
| [0002](0002-plain-css-with-cascade-layers.md) | Plain CSS with cascade layers, no CSS-in-JS                        |
| [0003](0003-render-prop.md)                   | Composition through Base UI's `render` prop                        |
| [0004](0004-appearance-without-light-dark.md) | Appearance through classes, not `light-dark()`                     |
| [0005](0005-toolchain-versions.md)            | TypeScript 6 and ESLint 10                                         |
| [0006](0006-layout-components.md)             | Layout components: server components with generated utilities      |
| [0007](0007-typography-components.md)         | Typography components on the layout machinery                      |
| [0008](0008-button-and-icons.md)              | Button on Base UI, and icons generated from Radix Icons            |
| [0009](0009-field.md)                         | Field: Base UI's Field with Radix Themes' TextField as the control |
| [0010](0010-icon-button.md)                   | IconButton on BaseButton                                           |
| [0011](0011-margin-overrides.md)              | Margin props through override variables                            |
| [0012](0012-docs-site-layout.md)              | Docs site: one page per component in a sidebar shell               |
| [0013](0013-alert-dialog.md)                  | AlertDialog on a shared BaseDialog                                 |
| [0014](0014-optical-icon-alignment.md)        | Optical alignment of icons in Button                               |
| [0015](0015-table.md)                         | Table on Base UI's ScrollArea                                      |
| [0016](0016-avatar.md)                        | Avatar on Base UI's Avatar                                         |
| [0017](0017-badge.md)                         | Badge on `useRender`                                               |
| [0018](0018-callout.md)                       | Callout on `useRender`, sized without context                      |
| [0019](0019-checkbox.md)                      | Checkbox, CheckboxGroup and CheckboxCards on Base UI's Checkbox    |
| [0020](0020-radio.md)                         | Radio, RadioGroup and RadioCards on Base UI's Radio                |
| [0021](0021-scroll-area.md)                   | A public ScrollArea on Base UI's ScrollArea                        |
| [0022](0022-segmented-control.md)             | SegmentedControl on Base UI's ToggleGroup                          |
| [0023](0023-separator.md)                     | Separator on Base UI's Separator                                   |
| [0024](0024-switch.md)                        | Switch on Base UI's Switch                                         |
| [0025](0025-text-direction.md)                | Text direction from `dir`, through one inherited number            |
| [0026](0026-ui-sdk.md)                        | Built on ui-sdk instead of Base UI (superseded by 0027)            |
| [0027](0027-back-to-base-ui.md)               | Back on Base UI                                                    |
