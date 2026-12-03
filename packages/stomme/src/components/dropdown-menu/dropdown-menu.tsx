'use client';

import { Menu as BaseUIMenu } from '@base-ui/react/menu';
import { useRender } from '@base-ui/react/use-render';
import * as React from 'react';

import type { AccentColor } from '../../colors';
import { classNames } from '../../helpers/class-names';
import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import {
  ThickCheckIcon,
  ThickChevronDownIcon,
  ThickChevronRightIcon,
  type ThickIconProps,
} from '../../helpers/thick-icons';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { sizePropDefs } from '../../props/layout.props';
import type { PropsOf } from '../../props/prop-def';
import { baseMenuContentPropDefs } from '../base-menu/base-menu.props';
import { splitPositioningProps, type PopperPositioningProps } from '../base-popper/base-popper';
import { ScrollArea } from '../scroll-area/scroll-area';
import { PortalTheme } from '../theme/portal-theme';
import {
  dropdownMenuDefaults,
  type DropdownMenuSize,
  type DropdownMenuVariant,
} from './dropdown-menu.props';

/*
 * Radix Themes' DropdownMenu on Base UI's Menu. Root, Trigger, Group,
 * RadioGroup and Sub (Base UI's SubmenuRoot) are Base UI's; Content and
 * SubContent bundle the portal, positioner and popup, with the items in a
 * ScrollArea, as in Radix. Radix's Label is Base UI's GroupLabel inside a
 * Group and a plain label outside one. SubContent takes its menu's size,
 * variant, colour and contrast, as in Radix. LinkItem is Base UI's, which
 * Radix has no part for.
 */

interface ContentLook {
  size: Responsive<DropdownMenuSize>;
  variant: DropdownMenuVariant;
  color: AccentColor | undefined;
  highContrast: boolean | undefined;
}

const ContentContext = React.createContext<ContentLook>({
  size: dropdownMenuDefaults.size,
  variant: dropdownMenuDefaults.variant,
  color: undefined,
  highContrast: undefined,
});

/** Whether a Label is inside a Group or RadioGroup, which it then labels. */
const GroupContext = React.createContext(false);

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

const contentPropDefs = { ...baseMenuContentPropDefs, ...sizePropDefs };

type ContentOwnProps = PropsOf<typeof sizePropDefs> &
  PopperPositioningProps & {
    /** `1` or `2`, responsive: padding, item height, type and corner radii. `2` by default. */
    size?: Responsive<DropdownMenuSize> | undefined;
    /** How the highlighted item is filled: `solid` (the default) or `soft`. */
    variant?: DropdownMenuVariant | undefined;
    /** An accent colour for this menu only; it fills the highlighted item. */
    color?: AccentColor | undefined;
    /** Fill a solid highlight with step 12 of the accent, for more contrast. */
    highContrast?: boolean | undefined;
    /** The element to portal into; `document.body` by default. */
    container?: BaseUIMenu.Portal.Props['container'];
    /** Keep the menu in the DOM while closed, hidden. */
    keepMounted?: boolean | undefined;
  };

export interface DropdownMenuContentProps
  extends Omit<BaseUIMenu.Popup.Props, keyof ContentOwnProps>, ContentOwnProps {}

function MenuContent(
  props: DropdownMenuContentProps & { look: ContentLook; sub: boolean },
): React.ReactElement {
  const { look, sub, ...contentProps } = props;
  // The viewport, whose padding a submenu is pulled up by, so its first item
  // lines up with its trigger, as Radix's -4px per size. Read when placed.
  const [viewport, setViewport] = React.useState<HTMLDivElement | null>(null);
  const [
    positioning,
    {
      container,
      keepMounted,
      size: _size,
      variant: _variant,
      color: _color,
      highContrast: _highContrast,
      className,
      style,
      children,
      ...rest
    },
  ] = splitPositioningProps(
    contentProps,
    sub
      ? {
          alignOffset: () => -viewportPadding(viewport),
          // Past the parent's solid outer shadow.
          sideOffset: 1,
          collisionPadding: dropdownMenuDefaults.collisionPadding,
        }
      : dropdownMenuDefaults,
  );
  const own = extractProps(
    { ...rest, size: look.size, className: undefined, style: undefined },
    contentPropDefs,
    classNames(
      'st-PopperContent st-BaseMenuContent st-DropdownMenuContent',
      sub && 'st-BaseMenuSubContent st-DropdownMenuSubContent',
      `st-variant-${look.variant}`,
      look.highContrast && 'st-high-contrast',
    ),
  );
  return (
    <BaseUIMenu.Portal container={container} keepMounted={keepMounted}>
      <PortalTheme className="st-DropdownMenuTheme">
        <BaseUIMenu.Positioner className="st-DropdownMenuPositioner" {...positioning}>
          <BaseUIMenu.Popup
            data-accent-color={look.color}
            {...own}
            className={mergeClassName(own.className, className)}
            style={mergeStyle(own.style, style)}
          >
            {/* Focus moves through the items, so the viewport isn't a tab stop. */}
            <ScrollArea ref={setViewport} type="auto" tabIndex={-1}>
              <ContentContext.Provider value={look}>{children}</ContentContext.Provider>
            </ScrollArea>
          </BaseUIMenu.Popup>
        </BaseUIMenu.Positioner>
      </PortalTheme>
    </BaseUIMenu.Portal>
  );
}

/** The viewport's top padding in pixels, which the size and `--scaling` set. */
function viewportPadding(viewport: HTMLElement | null): number {
  if (!viewport) return 0;
  return Number.parseFloat(getComputedStyle(viewport).paddingTop);
}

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
  const {
    size = dropdownMenuDefaults.size,
    variant = dropdownMenuDefaults.variant,
    color,
    highContrast,
  } = props;
  return <MenuContent {...props} look={{ size, variant, color, highContrast }} sub={false} />;
}

export type DropdownMenuSubContentProps = DropdownMenuContentProps;

/**
 * A submenu, in a portal, beside its `DropdownMenu.SubTrigger`, its first
 * item level with the trigger. It takes the `size`, `variant`, `color` and
 * `highContrast` of the menu it opens from, unless given its own; otherwise
 * as `DropdownMenu.Content`.
 */
export function DropdownMenuSubContent(props: DropdownMenuSubContentProps): React.ReactElement {
  const parent = React.useContext(ContentContext);
  const {
    size = parent.size,
    variant = parent.variant,
    color = parent.color,
    highContrast = parent.highContrast,
  } = props;
  return <MenuContent {...props} look={{ size, variant, color, highContrast }} sub />;
}

// Items

type ItemOwnProps = {
  /** An accent colour for this item: its text, and its fill while highlighted. */
  color?: AccentColor | undefined;
  /** A keyboard shortcut to show at the item's end, such as `⌘ E`. It isn't bound to the key. */
  shortcut?: React.ReactNode;
};

function Shortcut(props: { children: React.ReactNode }): React.ReactElement | null {
  if (props.children === undefined || props.children === null || props.children === false) {
    return null;
  }
  return <div className="st-BaseMenuShortcut st-DropdownMenuShortcut">{props.children}</div>;
}

function ItemIndicator(): React.ReactElement {
  return (
    <ThickCheckIcon className="st-BaseMenuItemIndicatorIcon st-DropdownMenuItemIndicatorIcon" />
  );
}

export interface DropdownMenuItemProps
  extends Omit<BaseUIMenu.Item.Props, keyof ItemOwnProps>, ItemOwnProps {}

/**
 * Base UI's Menu.Item: an action, a row the height the size sets, filled
 * while it is highlighted. `onClick` runs when it is chosen, by a press or
 * `Enter`, and the menu closes unless `closeOnClick` is `false`. Its children
 * sit in a row, 8px apart; `shortcut` goes at the end.
 */
export function DropdownMenuItem(props: DropdownMenuItemProps): React.ReactElement {
  const { className, color, shortcut, children, ...rest } = props;
  return (
    <BaseUIMenu.Item
      data-accent-color={color}
      {...rest}
      className={mergeClassName('st-BaseMenuItem st-DropdownMenuItem', className)}
    >
      {children}
      <Shortcut>{shortcut}</Shortcut>
    </BaseUIMenu.Item>
  );
}

export interface DropdownMenuLinkItemProps
  extends Omit<BaseUIMenu.LinkItem.Props, keyof ItemOwnProps>, ItemOwnProps {}

/**
 * Base UI's Menu.LinkItem: an item that is an `a`, for a menu of pages. Give
 * it an `href`, or a router's link through `render`. The menu stays open
 * unless `closeOnClick` is set. Otherwise as `DropdownMenu.Item`.
 */
export function DropdownMenuLinkItem(props: DropdownMenuLinkItemProps): React.ReactElement {
  const { className, color, shortcut, children, ...rest } = props;
  return (
    <BaseUIMenu.LinkItem
      data-accent-color={color}
      {...rest}
      className={mergeClassName('st-BaseMenuItem st-DropdownMenuItem', className)}
    >
      {children}
      <Shortcut>{shortcut}</Shortcut>
    </BaseUIMenu.LinkItem>
  );
}

export interface DropdownMenuCheckboxItemProps
  extends Omit<BaseUIMenu.CheckboxItem.Props, keyof ItemOwnProps>, ItemOwnProps {}

/**
 * Base UI's Menu.CheckboxItem: an item that is ticked or not (`checked`,
 * `defaultChecked`, `onCheckedChange`), with Radix Themes' check in the room
 * before it. The menu stays open when it is toggled unless `closeOnClick` is
 * set. Takes `shortcut` and `color` as `DropdownMenu.Item` does.
 */
export function DropdownMenuCheckboxItem(props: DropdownMenuCheckboxItemProps): React.ReactElement {
  const { className, color, shortcut, children, ...rest } = props;
  return (
    <BaseUIMenu.CheckboxItem
      data-accent-color={color}
      {...rest}
      className={mergeClassName(
        'st-BaseMenuItem st-BaseMenuCheckboxItem st-DropdownMenuItem st-DropdownMenuCheckboxItem',
        className,
      )}
    >
      {children}
      <BaseUIMenu.CheckboxItemIndicator className="st-BaseMenuItemIndicator st-DropdownMenuItemIndicator">
        <ItemIndicator />
      </BaseUIMenu.CheckboxItemIndicator>
      <Shortcut>{shortcut}</Shortcut>
    </BaseUIMenu.CheckboxItem>
  );
}

export type DropdownMenuRadioGroupProps = BaseUIMenu.RadioGroup.Props;

/**
 * Base UI's Menu.RadioGroup: holds which of its `DropdownMenu.RadioItem`s is
 * chosen (`value`, `defaultValue`, `onValueChange`). A `DropdownMenu.Label`
 * inside labels it.
 */
export function DropdownMenuRadioGroup(props: DropdownMenuRadioGroupProps): React.ReactElement {
  const { className, children, ...rest } = props;
  return (
    <BaseUIMenu.RadioGroup
      {...rest}
      className={mergeClassName('st-BaseMenuRadioGroup st-DropdownMenuRadioGroup', className)}
    >
      <GroupContext.Provider value>{children}</GroupContext.Provider>
    </BaseUIMenu.RadioGroup>
  );
}

export interface DropdownMenuRadioItemProps
  extends Omit<BaseUIMenu.RadioItem.Props, 'color'>, Omit<ItemOwnProps, 'shortcut'> {}

/**
 * Base UI's Menu.RadioItem: one choice of its RadioGroup, its `value`, with
 * Radix Themes' check in the room before it while chosen. The menu stays
 * open when it is chosen unless `closeOnClick` is set. Takes `color` as
 * `DropdownMenu.Item` does.
 */
export function DropdownMenuRadioItem(props: DropdownMenuRadioItemProps): React.ReactElement {
  const { className, color, children, ...rest } = props;
  return (
    <BaseUIMenu.RadioItem
      data-accent-color={color}
      {...rest}
      className={mergeClassName(
        'st-BaseMenuItem st-BaseMenuRadioItem st-DropdownMenuItem st-DropdownMenuRadioItem',
        className,
      )}
    >
      {children}
      <BaseUIMenu.RadioItemIndicator className="st-BaseMenuItemIndicator st-DropdownMenuItemIndicator">
        <ItemIndicator />
      </BaseUIMenu.RadioItemIndicator>
    </BaseUIMenu.RadioItem>
  );
}

// Groups, labels and separators

export type DropdownMenuGroupProps = BaseUIMenu.Group.Props;

/** Base UI's Menu.Group: items that belong together, labelled by a `DropdownMenu.Label` inside. */
export function DropdownMenuGroup(props: DropdownMenuGroupProps): React.ReactElement {
  const { className, children, ...rest } = props;
  return (
    <BaseUIMenu.Group
      {...rest}
      className={mergeClassName('st-BaseMenuGroup st-DropdownMenuGroup', className)}
    >
      <GroupContext.Provider value>{children}</GroupContext.Provider>
    </BaseUIMenu.Group>
  );
}

export type DropdownMenuLabelProps = BaseUIMenu.GroupLabel.Props;

/**
 * A heading among the items, in gray, which can't be chosen. In a
 * `DropdownMenu.Group` or `RadioGroup` it is Base UI's GroupLabel and names
 * the group for screen readers; outside one it is only text, as in Radix.
 */
export function DropdownMenuLabel(props: DropdownMenuLabelProps): React.ReactElement {
  const inGroup = React.useContext(GroupContext);
  const { className, ...rest } = props;
  const ownClassName = mergeClassName('st-BaseMenuLabel st-DropdownMenuLabel', className);
  return inGroup ? (
    <BaseUIMenu.GroupLabel {...rest} className={ownClassName} />
  ) : (
    <LooseLabel {...rest} className={ownClassName} />
  );
}

function LooseLabel(props: DropdownMenuLabelProps): React.ReactElement {
  const { render, ref, className, style, ...rest } = props;
  return useRender({
    defaultTagName: 'div',
    render,
    ref,
    state: {},
    props: {
      ...rest,
      className: typeof className === 'function' ? className({}) : className,
      style: typeof style === 'function' ? style({}) : style,
    },
  });
}

export type DropdownMenuSeparatorProps = BaseUIMenu.Separator.Props;

/** Base UI's Separator: a rule between items or groups, lined up with the items' text. */
export function DropdownMenuSeparator(props: DropdownMenuSeparatorProps): React.ReactElement {
  const { className, ...rest } = props;
  return (
    <BaseUIMenu.Separator
      {...rest}
      className={mergeClassName('st-BaseMenuSeparator st-DropdownMenuSeparator', className)}
    />
  );
}

// Submenus

export type DropdownMenuSubProps = BaseUIMenu.SubmenuRoot.Props;

/**
 * Base UI's Menu.SubmenuRoot, unchanged: a submenu, holding a
 * `DropdownMenu.SubTrigger` and a `DropdownMenu.SubContent`. Renders no
 * element; `open`, `defaultOpen` and `onOpenChange` as on the Root.
 */
export const DropdownMenuSub: typeof BaseUIMenu.SubmenuRoot = BaseUIMenu.SubmenuRoot;

export type DropdownMenuSubTriggerProps = BaseUIMenu.SubmenuTrigger.Props;

/**
 * Base UI's Menu.SubmenuTrigger: an item that opens its submenu, on hover,
 * a press or the arrow key towards it, with a chevron at its end. It stays
 * filled, more faintly, while the submenu is open.
 */
export function DropdownMenuSubTrigger(props: DropdownMenuSubTriggerProps): React.ReactElement {
  const { className, children, ...rest } = props;
  return (
    <BaseUIMenu.SubmenuTrigger
      {...rest}
      className={mergeClassName(
        'st-BaseMenuItem st-BaseMenuSubTrigger st-DropdownMenuItem st-DropdownMenuSubTrigger',
        className,
      )}
    >
      {children}
      <div className="st-BaseMenuShortcut st-DropdownMenuShortcut">
        <ThickChevronRightIcon className="st-BaseMenuSubTriggerIcon st-DropdownMenuSubTriggerIcon" />
      </div>
    </BaseUIMenu.SubmenuTrigger>
  );
}
