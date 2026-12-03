import {
  baseMenuDefaults,
  baseMenuSizes,
  baseMenuVariants,
  type BaseMenuSize,
  type BaseMenuVariant,
} from '../base-menu/base-menu.props';
import { popperPositioningDefaults } from '../base-popper/base-popper';

/** Radix Themes' menu sizes, `1` and `2`. */
export const contextMenuSizes: typeof baseMenuSizes = baseMenuSizes;
export type ContextMenuSize = BaseMenuSize;

/** How the highlighted item is filled: `solid` or `soft`. */
export const contextMenuContentVariants: typeof baseMenuVariants = baseMenuVariants;
export type ContextMenuVariant = BaseMenuVariant;

/** Radix Themes' defaults, where they differ from Base UI's. */
export const contextMenuDefaults: {
  size: ContextMenuSize;
  variant: ContextMenuVariant;
  side: 'inline-end';
  align: 'start';
  sideOffset: number;
  collisionPadding: number;
} = {
  ...baseMenuDefaults,
  ...popperPositioningDefaults,
  // Beside the pointer, 2px off it, as Radix's, which opens to the right; here
  // to the left in right-to-left text.
  side: 'inline-end',
  sideOffset: 2,
};
