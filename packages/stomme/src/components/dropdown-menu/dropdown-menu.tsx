'use client';

import { Menu as BaseUIMenu } from '@base-ui/react/menu';
import type * as React from 'react';

import { ThickChevronDownIcon, type ThickIconProps } from '../../helpers/thick-icons';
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
import { dropdownMenuDefaults } from './dropdown-menu.props';

/*
 * Radix Themes' DropdownMenu on Base UI's Menu. Root, Trigger and Sub (Base
 * UI's SubmenuRoot) are Base UI's; the other parts are base-menu's, which
 * ContextMenu shares. Content and SubContent bundle the portal, positioner
 * and popup, with the items in a ScrollArea, as in Radix. Radix's Label is
 * Base UI's GroupLabel inside a Group and a plain label outside one.
 * SubContent takes its menu's size, variant, colour and contrast, as in
 * Radix. LinkItem is Base UI's, which Radix has no part for.
 */

// Root and Trigger

export type DropdownMenuRootProps<Payload = unknown> = BaseUIMenu.Root.Props<Payload>;

/**
 * Base UI's Menu.Root, unchanged: holds the open state (`open`,
 * `defaultOpen`, `onOpenChange`). Renders no element. Modal unless `modal` is
 * `false`, as Radix's: the page doesn't scroll and outside presses only close
 * the menu. `loopFocus`, `orientation` and `highlightItemOnHover` set how the
 * keyboard and pointer move through the items.
 */
export const DropdownMenuRoot: typeof BaseUIMenu.Root = BaseUIMenu.Root;

export type DropdownMenuTriggerProps<Payload = unknown> = BaseUIMenu.Trigger.Props<Payload>;

/**
 * Base UI's Menu.Trigger, unchanged: a `button` that opens the menu, and has
 * `data-popup-open` while it is open; `openOnHover` opens it on hover too.
 * Give it a look with `render`: `<DropdownMenu.Trigger render={<Button />}>`.
 */
export const DropdownMenuTrigger: typeof BaseUIMenu.Trigger = BaseUIMenu.Trigger;

export type DropdownMenuTriggerIconProps = ThickIconProps;

/**
 * Radix Themes' 9 by 9 chevron, to end a trigger's label with:
 * `<Button>Options <DropdownMenu.TriggerIcon /></Button>`. Decorative.
 */
export function DropdownMenuTriggerIcon(props: DropdownMenuTriggerIconProps): React.ReactElement {
  return <ThickChevronDownIcon width="9" height="9" {...props} />;
}

export type DropdownMenuHandle<Payload = unknown> = BaseUIMenu.Handle<Payload>;

/** Links a Root to Triggers rendered outside it, and opens or closes it imperatively. */
export const createDropdownMenuHandle: typeof BaseUIMenu.createHandle = BaseUIMenu.createHandle;

// Content and SubContent

export type DropdownMenuContentProps = BaseMenuContentProps;

const placement: BaseMenuPlacement = {
  align: dropdownMenuDefaults.align,
  sideOffset: dropdownMenuDefaults.sideOffset,
  collisionPadding: dropdownMenuDefaults.collisionPadding,
};

/**
 * The menu, in a portal, below the trigger. As in Radix Themes it sits 4px
 * below the trigger, aligned to its start, and keeps 10px from the
 * viewport's edges; `side`, `sideOffset`, `align`, `alignOffset` and
 * `collisionPadding` change that. It scrolls once it reaches the viewport's
 * edge; the width and height props work as on Box. `size` (`1` or `2`,
 * responsive) sets the padding, item height, type and corner radii;
 * `variant`, `color` and `highContrast` set how the highlighted item is
 * filled, and the submenus inside take them too. Other props go to the
 * popup, `ref` and `render` included.
 */
export function DropdownMenuContent(props: DropdownMenuContentProps): React.ReactElement {
  return <BaseMenuContent {...props} menu="DropdownMenu" placement={placement} />;
}

export type DropdownMenuSubContentProps = DropdownMenuContentProps;

/**
 * A submenu, in a portal, beside its `DropdownMenu.SubTrigger`, its first
 * item level with the trigger. It takes the `size`, `variant`, `color` and
 * `highContrast` of the menu it opens from, unless given its own; otherwise
 * as `DropdownMenu.Content`.
 */
export function DropdownMenuSubContent(props: DropdownMenuSubContentProps): React.ReactElement {
  return <BaseMenuSubContent {...props} menu="DropdownMenu" />;
}

// Items

export type DropdownMenuItemProps = BaseMenuItemProps;

/**
 * Base UI's Menu.Item: an action, a row the height the size sets, filled
 * while it is highlighted. `onClick` runs when it is chosen, by a press or
 * `Enter`, and the menu closes unless `closeOnClick` is `false`. Its children
 * sit in a row, 8px apart; `shortcut` goes at the end.
 */
export function DropdownMenuItem(props: DropdownMenuItemProps): React.ReactElement {
  return <BaseMenuItem {...props} menu="DropdownMenu" />;
}

export type DropdownMenuLinkItemProps = BaseMenuLinkItemProps;

/**
 * Base UI's Menu.LinkItem: an item that is an `a`, for a menu of pages. Give
 * it an `href`, or a router's link through `render`. The menu stays open
 * unless `closeOnClick` is set. Otherwise as `DropdownMenu.Item`.
 */
export function DropdownMenuLinkItem(props: DropdownMenuLinkItemProps): React.ReactElement {
  return <BaseMenuLinkItem {...props} menu="DropdownMenu" />;
}

export type DropdownMenuCheckboxItemProps = BaseMenuCheckboxItemProps;

/**
 * Base UI's Menu.CheckboxItem: an item that is ticked or not (`checked`,
 * `defaultChecked`, `onCheckedChange`), with Radix Themes' check in the room
 * before it. The menu stays open when it is toggled unless `closeOnClick` is
 * set. Takes `shortcut` and `color` as `DropdownMenu.Item` does.
 */
export function DropdownMenuCheckboxItem(props: DropdownMenuCheckboxItemProps): React.ReactElement {
  return <BaseMenuCheckboxItem {...props} menu="DropdownMenu" />;
}

export type DropdownMenuRadioGroupProps = BaseMenuRadioGroupProps;

/**
 * Base UI's Menu.RadioGroup: holds which of its `DropdownMenu.RadioItem`s is
 * chosen (`value`, `defaultValue`, `onValueChange`). A `DropdownMenu.Label`
 * inside labels it.
 */
export function DropdownMenuRadioGroup(props: DropdownMenuRadioGroupProps): React.ReactElement {
  return <BaseMenuRadioGroup {...props} menu="DropdownMenu" />;
}

export type DropdownMenuRadioItemProps = BaseMenuRadioItemProps;

/**
 * Base UI's Menu.RadioItem: one choice of its RadioGroup, its `value`, with
 * Radix Themes' check in the room before it while chosen. The menu stays
 * open when it is chosen unless `closeOnClick` is set. Takes `color` as
 * `DropdownMenu.Item` does.
 */
export function DropdownMenuRadioItem(props: DropdownMenuRadioItemProps): React.ReactElement {
  return <BaseMenuRadioItem {...props} menu="DropdownMenu" />;
}

// Groups, labels and separators

export type DropdownMenuGroupProps = BaseMenuGroupProps;

/** Base UI's Menu.Group: items that belong together, labelled by a `DropdownMenu.Label` inside. */
export function DropdownMenuGroup(props: DropdownMenuGroupProps): React.ReactElement {
  return <BaseMenuGroup {...props} menu="DropdownMenu" />;
}

export type DropdownMenuLabelProps = BaseMenuLabelProps;

/**
 * A heading among the items, in gray, which can't be chosen. In a
 * `DropdownMenu.Group` or `RadioGroup` it is Base UI's GroupLabel and names
 * the group for screen readers; outside one it is only text, as in Radix.
 */
export function DropdownMenuLabel(props: DropdownMenuLabelProps): React.ReactElement {
  return <BaseMenuLabel {...props} menu="DropdownMenu" />;
}

export type DropdownMenuSeparatorProps = BaseMenuSeparatorProps;

/** Base UI's Separator: a rule between items or groups, lined up with the items' text. */
export function DropdownMenuSeparator(props: DropdownMenuSeparatorProps): React.ReactElement {
  return <BaseMenuSeparator {...props} menu="DropdownMenu" />;
}

// Submenus

export type DropdownMenuSubProps = BaseUIMenu.SubmenuRoot.Props;

/**
 * Base UI's Menu.SubmenuRoot, unchanged: a submenu, holding a
 * `DropdownMenu.SubTrigger` and a `DropdownMenu.SubContent`. Renders no
 * element; `open`, `defaultOpen` and `onOpenChange` as on the Root.
 */
export const DropdownMenuSub: typeof BaseUIMenu.SubmenuRoot = BaseUIMenu.SubmenuRoot;

export type DropdownMenuSubTriggerProps = BaseMenuSubTriggerProps;

/**
 * Base UI's Menu.SubmenuTrigger: an item that opens its submenu, on hover,
 * a press or the arrow key towards it, with a chevron at its end. It stays
 * filled, more faintly, while the submenu is open.
 */
export function DropdownMenuSubTrigger(props: DropdownMenuSubTriggerProps): React.ReactElement {
  return <BaseMenuSubTrigger {...props} menu="DropdownMenu" />;
}
