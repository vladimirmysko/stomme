'use client';

import { ContextMenu as BaseUIContextMenu } from '@base-ui/react/context-menu';
import type * as React from 'react';

import {
  BaseMenuCheckboxItem,
  type BaseMenuCheckboxItemProps,
  BaseMenuContent,
  type BaseMenuContentProps,
  BaseMenuGroup,
  type BaseMenuGroupProps,
  BaseMenuItem,
  type BaseMenuItemProps,
  BaseMenuLabel,
  type BaseMenuLabelProps,
  BaseMenuLinkItem,
  type BaseMenuLinkItemProps,
  type BaseMenuPlacement,
  BaseMenuRadioGroup,
  type BaseMenuRadioGroupProps,
  BaseMenuRadioItem,
  type BaseMenuRadioItemProps,
  BaseMenuSeparator,
  type BaseMenuSeparatorProps,
  BaseMenuSubContent,
  BaseMenuSubTrigger,
  type BaseMenuSubTriggerProps,
} from '../base-menu/base-menu';
import { contextMenuDefaults } from './context-menu.props';

/*
 * Radix Themes' ContextMenu on Base UI's ContextMenu, whose parts past the
 * Root, Trigger and Positioner are Menu's. Root, Trigger and Sub (Base UI's
 * SubmenuRoot) are Base UI's; the other parts are base-menu's, which
 * DropdownMenu shares. Content opens at the pointer, its first item level
 * with it, as Radix Themes' does; the rest is as in DropdownMenu.
 */

// Root and Trigger

export type ContextMenuRootProps = BaseUIContextMenu.Root.Props;

/**
 * Base UI's ContextMenu.Root, unchanged: holds the open state (`open`,
 * `defaultOpen`, `onOpenChange`). Renders no element. `disabled` leaves the
 * browser's own menu to the trigger; `loopFocus`, `orientation` and
 * `highlightItemOnHover` set how the keyboard and pointer move through the
 * items.
 */
export const ContextMenuRoot: typeof BaseUIContextMenu.Root = BaseUIContextMenu.Root;

export type ContextMenuTriggerProps = BaseUIContextMenu.Trigger.Props;

/**
 * Base UI's ContextMenu.Trigger, unchanged: the area, a `div`, that opens the
 * menu on a right click or a long press, and has `data-popup-open` while it
 * is open. Render another element with `render`:
 * `<ContextMenu.Trigger render={<Card />}>`.
 */
export const ContextMenuTrigger: typeof BaseUIContextMenu.Trigger = BaseUIContextMenu.Trigger;

// Content and SubContent

export type ContextMenuContentProps = BaseMenuContentProps;

const placement: BaseMenuPlacement = {
  side: contextMenuDefaults.side,
  align: contextMenuDefaults.align,
  sideOffset: contextMenuDefaults.sideOffset,
  collisionPadding: contextMenuDefaults.collisionPadding,
  // To the pointer's other side at the viewport's edge, as Radix's; Base UI
  // slides a context menu over the pointer unless told to flip.
  collisionAvoidance: { side: 'flip' },
  alignToFirstItem: true,
};

/**
 * The menu, in a portal, at the pointer. As in Radix Themes it opens 2px
 * past the pointer, towards the end of the line, its first item level with
 * it, keeps 10px from the viewport's edges, and opens to the pointer's other
 * side where there is no room; `side`, `sideOffset`, `align`, `alignOffset`,
 * `collisionPadding`, `collisionAvoidance` and `anchor` change that. It
 * scrolls once it reaches the viewport's edge; the width and height props
 * work as on Box. `size` (`1` or `2`, responsive) sets the padding, item
 * height, type and corner radii; `variant`, `color` and `highContrast` set
 * how the highlighted item is filled, and the submenus inside take them too.
 * Other props go to the popup, `ref` and `render` included.
 */
export function ContextMenuContent(props: ContextMenuContentProps): React.ReactElement {
  return <BaseMenuContent {...props} menu="ContextMenu" placement={placement} />;
}

export type ContextMenuSubContentProps = ContextMenuContentProps;

/**
 * A submenu, in a portal, beside its `ContextMenu.SubTrigger`, its first item
 * level with the trigger. It takes the `size`, `variant`, `color` and
 * `highContrast` of the menu it opens from, unless given its own; otherwise
 * as `ContextMenu.Content`.
 */
export function ContextMenuSubContent(props: ContextMenuSubContentProps): React.ReactElement {
  return <BaseMenuSubContent {...props} menu="ContextMenu" />;
}

// Items

export type ContextMenuItemProps = BaseMenuItemProps;

/**
 * Base UI's Menu.Item: an action, a row the height the size sets, filled
 * while it is highlighted. `onClick` runs when it is chosen, by a press or
 * `Enter`, and the menu closes unless `closeOnClick` is `false`. Its children
 * sit in a row, 8px apart; `shortcut` goes at the end.
 */
export function ContextMenuItem(props: ContextMenuItemProps): React.ReactElement {
  return <BaseMenuItem {...props} menu="ContextMenu" />;
}

export type ContextMenuLinkItemProps = BaseMenuLinkItemProps;

/**
 * Base UI's Menu.LinkItem: an item that is an `a`. Give it an `href`, or a
 * router's link through `render`. The menu stays open unless `closeOnClick`
 * is set. Otherwise as `ContextMenu.Item`.
 */
export function ContextMenuLinkItem(props: ContextMenuLinkItemProps): React.ReactElement {
  return <BaseMenuLinkItem {...props} menu="ContextMenu" />;
}

export type ContextMenuCheckboxItemProps = BaseMenuCheckboxItemProps;

/**
 * Base UI's Menu.CheckboxItem: an item that is ticked or not (`checked`,
 * `defaultChecked`, `onCheckedChange`), with Radix Themes' check in the room
 * before it. The menu stays open when it is toggled unless `closeOnClick` is
 * set. Takes `shortcut` and `color` as `ContextMenu.Item` does.
 */
export function ContextMenuCheckboxItem(props: ContextMenuCheckboxItemProps): React.ReactElement {
  return <BaseMenuCheckboxItem {...props} menu="ContextMenu" />;
}

export type ContextMenuRadioGroupProps = BaseMenuRadioGroupProps;

/**
 * Base UI's Menu.RadioGroup: holds which of its `ContextMenu.RadioItem`s is
 * chosen (`value`, `defaultValue`, `onValueChange`). A `ContextMenu.Label`
 * inside labels it.
 */
export function ContextMenuRadioGroup(props: ContextMenuRadioGroupProps): React.ReactElement {
  return <BaseMenuRadioGroup {...props} menu="ContextMenu" />;
}

export type ContextMenuRadioItemProps = BaseMenuRadioItemProps;

/**
 * Base UI's Menu.RadioItem: one choice of its RadioGroup, its `value`, with
 * Radix Themes' check in the room before it while chosen. The menu stays
 * open when it is chosen unless `closeOnClick` is set. Takes `color` as
 * `ContextMenu.Item` does.
 */
export function ContextMenuRadioItem(props: ContextMenuRadioItemProps): React.ReactElement {
  return <BaseMenuRadioItem {...props} menu="ContextMenu" />;
}

// Groups, labels and separators

export type ContextMenuGroupProps = BaseMenuGroupProps;

/** Base UI's Menu.Group: items that belong together, labelled by a `ContextMenu.Label` inside. */
export function ContextMenuGroup(props: ContextMenuGroupProps): React.ReactElement {
  return <BaseMenuGroup {...props} menu="ContextMenu" />;
}

export type ContextMenuLabelProps = BaseMenuLabelProps;

/**
 * A heading among the items, in gray, which can't be chosen. In a
 * `ContextMenu.Group` or `RadioGroup` it is Base UI's GroupLabel and names
 * the group for screen readers; outside one it is only text, as in Radix.
 */
export function ContextMenuLabel(props: ContextMenuLabelProps): React.ReactElement {
  return <BaseMenuLabel {...props} menu="ContextMenu" />;
}

export type ContextMenuSeparatorProps = BaseMenuSeparatorProps;

/** Base UI's Separator: a rule between items or groups, lined up with the items' text. */
export function ContextMenuSeparator(props: ContextMenuSeparatorProps): React.ReactElement {
  return <BaseMenuSeparator {...props} menu="ContextMenu" />;
}

// Submenus

export type ContextMenuSubProps = BaseUIContextMenu.SubmenuRoot.Props;

/**
 * Base UI's Menu.SubmenuRoot, unchanged: a submenu, holding a
 * `ContextMenu.SubTrigger` and a `ContextMenu.SubContent`. Renders no
 * element; `open`, `defaultOpen` and `onOpenChange` as on the Root.
 */
export const ContextMenuSub: typeof BaseUIContextMenu.SubmenuRoot = BaseUIContextMenu.SubmenuRoot;

export type ContextMenuSubTriggerProps = BaseMenuSubTriggerProps;

/**
 * Base UI's Menu.SubmenuTrigger: an item that opens its submenu, on hover,
 * a press or the arrow key towards it, with a chevron at its end. It stays
 * filled, more faintly, while the submenu is open.
 */
export function ContextMenuSubTrigger(props: ContextMenuSubTriggerProps): React.ReactElement {
  return <BaseMenuSubTrigger {...props} menu="ContextMenu" />;
}
