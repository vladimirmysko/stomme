# 0026. Built on ui-sdk instead of Base UI

**Status:** Superseded by 0027 (2026-12-02). Was accepted 2026-11-27, superseding
0003 and the Base UI parts of the component records listed below.

## Context

Stomme was built on Base UI 1.9: its parts gave each component its behaviour,
and its `useRender` gave Stomme's own elements the `render` prop. ui-sdk
(`@ui-sdk/react` and `@ui-sdk/core`, 0.1.0-beta.17) is a library of the same
kind: unstyled parts with `data-slot` and state attributes, a `render` prop,
controlled or default state with `onValueChange(value, details)`. It also
ships what Base UI lacked or did awkwardly for Stomme:

- `renderElement` from `@ui-sdk/react/primitive` renders a plain element with
  a `render` prop and **uses no hooks**, where `useRender` only skipped its hook
  because `document` is undefined on the server (0006).
- Components read the text direction from the page, the nearest `dir`
  attribute, with no provider (0025).
- Popups render in place, in the top layer, with no portal (0013).
- A real `SegmentedControl`, where Base UI had only ToggleGroup (0022).

It is a beta, published the day before it was adopted. Stomme is unreleased
(0.0.0), so its public API could follow.

## Decision

- **Look and props follow Radix Themes, as before; behaviour and state follow
  ui-sdk**, the way they followed Base UI. Where the two libraries differ, the
  API takes ui-sdk's shape: change callbacks get `(value, details)` and
  `details.cancel()`, controllers replace handles
  (`createAlertDialogController`), validation is the browser's.
- **`renderElement` everywhere Stomme renders its own element.** The props are
  `ElementProps<Tag>` (src/helpers/element-props.ts): the element's own,
  `ref` included, plus `render`. `ref` stays among the props passed to
  `renderElement`; naming it separately trips the React Compiler's ref rule.
  A `render` element's classes now come after the component's.
- **The CSS keys off ui-sdk's attributes.** Most have Base UI's names
  (`data-checked`, `data-unchecked`, `data-disabled`, `data-readonly`,
  `data-orientation`, `data-starting-style`, `data-ending-style`); an open
  popup's trigger has `data-open`, not `data-popup-open`. `ui-sdk` is the
  first layer in every layer-order statement, so Stomme's layers win over the
  CSS ui-sdk adds, and helpers.css carries ui-sdk's rule for closed parts,
  which server HTML needs before ui-sdk adds it on mount.
- **Per component:**
  - **Theme:** `dir` only sets the attribute. `DirectionProvider`,
    `ThemeContextValue.dir` and `useOptionalThemeContext` are gone.
  - **Button / IconButton:** ui-sdk's Button. `nativeButton` is gone:
    `render={<a href />}` makes a link, which `disabled` keeps from navigating.
  - **Checkbox, Radio, Switch and the groups and cards:** the controls are
    `button`s, as Radix's are, with their own `id`. `checked="indeterminate"`
    replaces Base UI's `indeterminate`, as in Radix. Group values are strings.
    ui-sdk marks a radio or checkbox group invalid but not its items, so the
    red invalid styles also match an invalid ancestor.
  - **Separator:** ui-sdk's `decorative` gives `role="none"`, so the undefined
    props that undid Base UI's role, and the `'use client'` they needed (0023),
    are gone: Separator is a server component.
  - **Avatar:** ui-sdk renders a real `img` from the server on and hides it
    until it loads, so the preload, `keepMounted` for lazy images and the
    status state are gone. The fallback reads the status from its own state.
  - **Field:** ui-sdk's Field, with ui-sdk's Input as the control. Errors show
    once a submit finds the field invalid, or with `invalid`. `Field.Validity`,
    `validate` and `validationMode` are gone.
  - **SegmentedControl:** ui-sdk's SegmentedControl, a radio group, replaces
    0022's ToggleGroup and its workarounds (holding the value, redirecting
    focus to the selected item). The indicator stays Radix's CSS, so server
    HTML shows it; ui-sdk's hidden input after each item means the rules count
    with `:nth-child(… of .st-SegmentedControlItem)`.
  - **ScrollArea / Table:** ui-sdk decides when a bar shows, from `type` and
    `scrollHideDelay`, and marks it `data-visible`; the CSS only fades it in
    and out on that. 0021's rules on Base UI's `data-hovering` /
    `data-scrolling`, and its allowance for Base UI's 500ms scrolling timeout,
    are gone. ui-sdk leaves out a bar or thumb with nothing to scroll itself. ui-sdk's
    viewport sets `overflow: auto` inline, so an `st-scrollbars-*` class with
    `!important` clips the axis without a bar.
  - **AlertDialog:** the popup renders in place, so it inherits its Theme's
    tokens and `dir` from the DOM, and 0013's portalled Theme is gone. ui-sdk's
    Content is the popup itself, centred by CSS; BaseDialog takes the parts to
    render, since ui-sdk gives AlertDialog and Dialog their own. Action and
    Cancel are ui-sdk's Close with `value="confirm"` / `"cancel"`. Cancel keeps
    the initial focus, or else the first focusable element, rather than
    ui-sdk's first Close.

## Consequences

- One dependency fewer to reason about for direction, portals and server
  rendering, and less Stomme code working around its primitive.
- **A beta underneath.** ui-sdk's API may still change; upgrades need the
  tests and a pass over the docs site. The installed docs
  (`packages/stomme/node_modules/@ui-sdk/react/docs/`) match the installed
  version; read them, not the compiled JS.
- **Behaviour changes users will notice:** arrow keys in a SegmentedControl
  select as they move (Radix's wait for Space or Enter). Field no longer
  validates on blur.
  A long AlertDialog scrolls inside the popup, where Radix scrolls the
  overlay.
- **No Theme in a `container`.** A dialog given a `container` outside its
  Theme loses the tokens, since there is no portalled Theme any more.
- **Pressing an item twice** in a SegmentedControl, or a radio, never clears
  it: ui-sdk's radio groups don't uncheck, which is what Radix wants anyway.
