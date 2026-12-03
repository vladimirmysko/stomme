import type { PropDef } from '../../props/prop-def';

/*
 * What Radix Themes' menus (`rt-BaseMenu*`) share: the content's sizes and
 * how the highlighted item is filled. DropdownMenu reads them; a ContextMenu
 * would too.
 */

export const baseMenuSizes = ['1', '2'] as const;
export type BaseMenuSize = (typeof baseMenuSizes)[number];

/** How the highlighted item is filled. */
export const baseMenuVariants = ['solid', 'soft'] as const;
export type BaseMenuVariant = (typeof baseMenuVariants)[number];

interface BaseMenuSizeStyle {
  /** Around the items, inside the popup. */
  padding: string;
  itemHeight: string;
  /** Items' start padding in a menu without checkbox or radio items. */
  itemPaddingStart: string;
  /** Items' start padding in a menu with them: room for the check. */
  itemPaddingStartIndicator: string;
  itemPaddingEnd: string;
  radius: string;
  itemRadius: string;
  /** The check's and the submenu chevron's width and height. */
  iconSize: string;
  /** Step of the type scale. */
  text: string;
}

/** Radix Themes' base-menu.css, size by size. */
const sizeStyles: Record<BaseMenuSize, BaseMenuSizeStyle> = {
  '1': {
    padding: 'var(--space-1)',
    itemHeight: 'var(--space-5)',
    itemPaddingStart: 'var(--space-2)',
    itemPaddingStartIndicator: 'calc(var(--space-5) / 1.2)',
    itemPaddingEnd: 'var(--space-2)',
    radius: 'var(--radius-3)',
    itemRadius: 'var(--radius-1)',
    iconSize: 'calc(8px * var(--scaling))',
    text: '1',
  },
  '2': {
    padding: 'var(--space-2)',
    itemHeight: 'var(--space-6)',
    itemPaddingStart: 'var(--space-3)',
    itemPaddingStartIndicator: 'var(--space-5)',
    itemPaddingEnd: 'var(--space-3)',
    radius: 'var(--radius-4)',
    itemRadius: 'var(--radius-2)',
    iconSize: 'calc(10px * var(--scaling))',
    text: '2',
  },
};

export const baseMenuContentPropDefs: { size: PropDef<BaseMenuSize, false> } = {
  /**
   * Padding, item height, corner radii and type, as `--base-menu-*`
   * properties base-menu.css reads.
   */
  size: {
    className: 'size',
    properties: [],
    values: baseMenuSizes,
    arbitrary: false,
    scope: '.st-BaseMenuContent',
    rules: (size) => {
      const style = sizeStyles[size];
      return {
        '&': {
          '--base-menu-content-padding': style.padding,
          '--base-menu-content-border-radius': style.radius,
          '--base-menu-item-height': style.itemHeight,
          '--base-menu-item-padding-start-plain': style.itemPaddingStart,
          '--base-menu-item-padding-start-indicator': style.itemPaddingStartIndicator,
          '--base-menu-item-padding-end': style.itemPaddingEnd,
          '--base-menu-item-border-radius': style.itemRadius,
          '--base-menu-icon-size': style.iconSize,
          'font-size': `var(--font-size-${style.text})`,
          'line-height': `var(--line-height-${style.text})`,
          'letter-spacing': `var(--letter-spacing-${style.text})`,
        },
      };
    },
  },
};

/** Radix Themes' defaults for a menu's content. */
export const baseMenuDefaults: { size: BaseMenuSize; variant: BaseMenuVariant } = {
  size: '2',
  variant: 'solid',
};
