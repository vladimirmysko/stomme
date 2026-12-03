import {
  baseMenuDefaults,
  baseMenuSizes,
  baseMenuVariants,
  type BaseMenuSize,
  type BaseMenuVariant,
} from '../base-menu/base-menu.props';
import { popperPositioningDefaults } from '../base-popper/base-popper';

/** Radix Themes' menu sizes, `1` and `2`. */
export const dropdownMenuSizes: typeof baseMenuSizes = baseMenuSizes;
export type DropdownMenuSize = BaseMenuSize;

/** How the highlighted item is filled: `solid` or `soft`. */
export const dropdownMenuContentVariants: typeof baseMenuVariants = baseMenuVariants;
export type DropdownMenuVariant = BaseMenuVariant;

/** Radix Themes' defaults, where they differ from Base UI's. */
export const dropdownMenuDefaults: {
  size: DropdownMenuSize;
  variant: DropdownMenuVariant;
  align: 'start';
  sideOffset: number;
  collisionPadding: number;
} = {
  ...baseMenuDefaults,
  ...popperPositioningDefaults,
  // A menu sits 4px off its trigger, closer than a popover's 8px.
  sideOffset: 4,
};
