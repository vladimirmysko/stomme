'use client';

import { Menu as BaseUIMenu } from '@base-ui/react/menu';
import { useRender } from '@base-ui/react/use-render';
import * as React from 'react';

import type { AccentColor } from '../../colors';
import { classNames } from '../../helpers/class-names';
import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import { ThickCheckIcon, ThickChevronRightIcon } from '../../helpers/thick-icons';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { sizePropDefs } from '../../props/layout.props';
import type { PropsOf } from '../../props/prop-def';
import {
  popperPositioningDefaults,
  splitPositioningProps,
  type PopperPositioningProps,
} from '../base-popper/base-popper';
import { ScrollArea } from '../scroll-area/scroll-area';
import { PortalTheme } from '../theme/portal-theme';
import {
  baseMenuContentPropDefs,
  baseMenuDefaults,
  type BaseMenuSize,
  type BaseMenuVariant,
} from './base-menu.props';

/*
 * The parts Radix Themes' menus share, on Base UI's Menu, whose parts Base
 * UI's ContextMenu reuses. DropdownMenu and ContextMenu wrap each one, naming
 * themselves in `menu` so every element has both `st-BaseMenu*` and its own
 * class, as Radix's do. Not exported from the package.
 */

/** The menus built on these parts, as their class names spell them. */
export type BaseMenuName = 'DropdownMenu' | 'ContextMenu';

interface ContentLook {
  size: Responsive<BaseMenuSize>;
  variant: BaseMenuVariant;
  color: AccentColor | undefined;
  highContrast: boolean | undefined;
}

const ContentContext = React.createContext<ContentLook>({
  size: baseMenuDefaults.size,
  variant: baseMenuDefaults.variant,
  color: undefined,
  highContrast: undefined,
});

/** Whether a Label is inside a Group or RadioGroup, which it then labels. */
const GroupContext = React.createContext(false);

interface Named {
  menu: BaseMenuName;
}

// Content and SubContent

const contentPropDefs = { ...baseMenuContentPropDefs, ...sizePropDefs };

type ContentOwnProps = PropsOf<typeof sizePropDefs> &
  PopperPositioningProps & {
    /** `1` or `2`, responsive: padding, item height, type and corner radii. `2` by default. */
    size?: Responsive<BaseMenuSize> | undefined;
    /** How the highlighted item is filled: `solid` (the default) or `soft`. */
    variant?: BaseMenuVariant | undefined;
    /** An accent colour for this menu only; it fills the highlighted item. */
    color?: AccentColor | undefined;
    /** Fill a solid highlight with step 12 of the accent, for more contrast. */
    highContrast?: boolean | undefined;
    /** The element to portal into; `document.body` by default. */
    container?: BaseUIMenu.Portal.Props['container'];
    /** Keep the menu in the DOM while closed, hidden. */
    keepMounted?: boolean | undefined;
  };

export interface BaseMenuContentProps
  extends Omit<BaseUIMenu.Popup.Props, keyof ContentOwnProps>, ContentOwnProps {}

/** Where a root menu's content goes, unless its props say otherwise. */
export interface BaseMenuPlacement extends PopperPositioningProps {
  /** Pull the content back by its viewport's padding, so its first item is level with the anchor. */
  alignToFirstItem?: boolean | undefined;
}

/** A submenu's: 1px past the parent's solid outer shadow, its first item level with its trigger. */
const subPlacement: BaseMenuPlacement = {
  sideOffset: 1,
  collisionPadding: popperPositioningDefaults.collisionPadding,
  alignToFirstItem: true,
};

function MenuContent(
  props: BaseMenuContentProps & Named & { look: ContentLook; placement: BaseMenuPlacement | null },
): React.ReactElement {
  const { menu, look, placement, ...contentProps } = props;
  const sub = placement === null;
  // The viewport, whose padding the content is pulled back by, so its first
  // item lines up with its anchor, as Radix's -4px per size. Read when placed.
  const [viewport, setViewport] = React.useState<HTMLDivElement | null>(null);
  const { alignToFirstItem, ...defaults } = placement ?? subPlacement;
  if (alignToFirstItem) defaults.alignOffset = () => -viewportPadding(viewport);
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
  ] = splitPositioningProps(contentProps, defaults);
  const own = extractProps(
    { ...rest, size: look.size, className: undefined, style: undefined },
    contentPropDefs,
    classNames(
      `st-PopperContent st-BaseMenuContent st-${menu}Content`,
      sub && `st-BaseMenuSubContent st-${menu}SubContent`,
      `st-variant-${look.variant}`,
      look.highContrast && 'st-high-contrast',
    ),
  );
  return (
    <BaseUIMenu.Portal container={container} keepMounted={keepMounted}>
      <PortalTheme className={`st-${menu}Theme`}>
        <BaseUIMenu.Positioner className={`st-${menu}Positioner`} {...positioning}>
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

/** A root menu's content, placed as `placement` says unless its props say otherwise. */
export function BaseMenuContent(
  props: BaseMenuContentProps & Named & { placement: BaseMenuPlacement },
): React.ReactElement {
  const {
    size = baseMenuDefaults.size,
    variant = baseMenuDefaults.variant,
    color,
    highContrast,
  } = props;
  return <MenuContent {...props} look={{ size, variant, color, highContrast }} />;
}

/** A submenu's content: its menu's look unless given its own, its first item level with its trigger. */
export function BaseMenuSubContent(props: BaseMenuContentProps & Named): React.ReactElement {
  const parent = React.useContext(ContentContext);
  const {
    size = parent.size,
    variant = parent.variant,
    color = parent.color,
    highContrast = parent.highContrast,
  } = props;
  return <MenuContent {...props} look={{ size, variant, color, highContrast }} placement={null} />;
}

// Items

type ItemOwnProps = {
  /** An accent colour for this item: its text, and its fill while highlighted. */
  color?: AccentColor | undefined;
  /** A keyboard shortcut to show at the item's end, such as `⌘ E`. It isn't bound to the key. */
  shortcut?: React.ReactNode;
};

function Shortcut(props: Named & { children: React.ReactNode }): React.ReactElement | null {
  if (props.children === undefined || props.children === null || props.children === false) {
    return null;
  }
  return <div className={`st-BaseMenuShortcut st-${props.menu}Shortcut`}>{props.children}</div>;
}

function ItemIndicator(props: Named): React.ReactElement {
  return (
    <ThickCheckIcon className={`st-BaseMenuItemIndicatorIcon st-${props.menu}ItemIndicatorIcon`} />
  );
}

export interface BaseMenuItemProps
  extends Omit<BaseUIMenu.Item.Props, keyof ItemOwnProps>, ItemOwnProps {}

export function BaseMenuItem(props: BaseMenuItemProps & Named): React.ReactElement {
  const { menu, className, color, shortcut, children, ...rest } = props;
  return (
    <BaseUIMenu.Item
      data-accent-color={color}
      {...rest}
      className={mergeClassName(`st-BaseMenuItem st-${menu}Item`, className)}
    >
      {children}
      <Shortcut menu={menu}>{shortcut}</Shortcut>
    </BaseUIMenu.Item>
  );
}

export interface BaseMenuLinkItemProps
  extends Omit<BaseUIMenu.LinkItem.Props, keyof ItemOwnProps>, ItemOwnProps {}

export function BaseMenuLinkItem(props: BaseMenuLinkItemProps & Named): React.ReactElement {
  const { menu, className, color, shortcut, children, ...rest } = props;
  return (
    <BaseUIMenu.LinkItem
      data-accent-color={color}
      {...rest}
      className={mergeClassName(`st-BaseMenuItem st-${menu}Item`, className)}
    >
      {children}
      <Shortcut menu={menu}>{shortcut}</Shortcut>
    </BaseUIMenu.LinkItem>
  );
}

export interface BaseMenuCheckboxItemProps
  extends Omit<BaseUIMenu.CheckboxItem.Props, keyof ItemOwnProps>, ItemOwnProps {}

export function BaseMenuCheckboxItem(props: BaseMenuCheckboxItemProps & Named): React.ReactElement {
  const { menu, className, color, shortcut, children, ...rest } = props;
  return (
    <BaseUIMenu.CheckboxItem
      data-accent-color={color}
      {...rest}
      className={mergeClassName(
        `st-BaseMenuItem st-BaseMenuCheckboxItem st-${menu}Item st-${menu}CheckboxItem`,
        className,
      )}
    >
      {children}
      <BaseUIMenu.CheckboxItemIndicator
        className={`st-BaseMenuItemIndicator st-${menu}ItemIndicator`}
      >
        <ItemIndicator menu={menu} />
      </BaseUIMenu.CheckboxItemIndicator>
      <Shortcut menu={menu}>{shortcut}</Shortcut>
    </BaseUIMenu.CheckboxItem>
  );
}

export type BaseMenuRadioGroupProps = BaseUIMenu.RadioGroup.Props;

export function BaseMenuRadioGroup(props: BaseMenuRadioGroupProps & Named): React.ReactElement {
  const { menu, className, children, ...rest } = props;
  return (
    <BaseUIMenu.RadioGroup
      {...rest}
      className={mergeClassName(`st-BaseMenuRadioGroup st-${menu}RadioGroup`, className)}
    >
      <GroupContext.Provider value>{children}</GroupContext.Provider>
    </BaseUIMenu.RadioGroup>
  );
}

export interface BaseMenuRadioItemProps
  extends Omit<BaseUIMenu.RadioItem.Props, 'color'>, Omit<ItemOwnProps, 'shortcut'> {}

export function BaseMenuRadioItem(props: BaseMenuRadioItemProps & Named): React.ReactElement {
  const { menu, className, color, children, ...rest } = props;
  return (
    <BaseUIMenu.RadioItem
      data-accent-color={color}
      {...rest}
      className={mergeClassName(
        `st-BaseMenuItem st-BaseMenuRadioItem st-${menu}Item st-${menu}RadioItem`,
        className,
      )}
    >
      {children}
      <BaseUIMenu.RadioItemIndicator className={`st-BaseMenuItemIndicator st-${menu}ItemIndicator`}>
        <ItemIndicator menu={menu} />
      </BaseUIMenu.RadioItemIndicator>
    </BaseUIMenu.RadioItem>
  );
}

// Groups, labels and separators

export type BaseMenuGroupProps = BaseUIMenu.Group.Props;

export function BaseMenuGroup(props: BaseMenuGroupProps & Named): React.ReactElement {
  const { menu, className, children, ...rest } = props;
  return (
    <BaseUIMenu.Group
      {...rest}
      className={mergeClassName(`st-BaseMenuGroup st-${menu}Group`, className)}
    >
      <GroupContext.Provider value>{children}</GroupContext.Provider>
    </BaseUIMenu.Group>
  );
}

export type BaseMenuLabelProps = BaseUIMenu.GroupLabel.Props;

/** Base UI's GroupLabel in a Group or RadioGroup, which it names; plain text outside one. */
export function BaseMenuLabel(props: BaseMenuLabelProps & Named): React.ReactElement {
  const inGroup = React.useContext(GroupContext);
  const { menu, className, ...rest } = props;
  const ownClassName = mergeClassName(`st-BaseMenuLabel st-${menu}Label`, className);
  return inGroup ? (
    <BaseUIMenu.GroupLabel {...rest} className={ownClassName} />
  ) : (
    <LooseLabel {...rest} className={ownClassName} />
  );
}

function LooseLabel(props: BaseMenuLabelProps): React.ReactElement {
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

export type BaseMenuSeparatorProps = BaseUIMenu.Separator.Props;

export function BaseMenuSeparator(props: BaseMenuSeparatorProps & Named): React.ReactElement {
  const { menu, className, ...rest } = props;
  return (
    <BaseUIMenu.Separator
      {...rest}
      className={mergeClassName(`st-BaseMenuSeparator st-${menu}Separator`, className)}
    />
  );
}

// Submenus

export type BaseMenuSubTriggerProps = BaseUIMenu.SubmenuTrigger.Props;

export function BaseMenuSubTrigger(props: BaseMenuSubTriggerProps & Named): React.ReactElement {
  const { menu, className, children, ...rest } = props;
  return (
    <BaseUIMenu.SubmenuTrigger
      {...rest}
      className={mergeClassName(
        `st-BaseMenuItem st-BaseMenuSubTrigger st-${menu}Item st-${menu}SubTrigger`,
        className,
      )}
    >
      {children}
      <div className={`st-BaseMenuShortcut st-${menu}Shortcut`}>
        <ThickChevronRightIcon className={`st-BaseMenuSubTriggerIcon st-${menu}SubTriggerIcon`} />
      </div>
    </BaseUIMenu.SubmenuTrigger>
  );
}
