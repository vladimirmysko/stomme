import type { PropDef } from '../../props/prop-def';
import { popperPositioningDefaults } from '../base-popper/base-popper';
import { fieldSizes, type FieldSize } from '../field/field.props';

/** The field's sizes: the input is a text field, and the list and chips follow it. */
export const comboboxSizes: typeof fieldSizes = fieldSizes;
export type ComboboxSize = FieldSize;

/** How the highlighted item is filled: Radix Themes' Select content variants. */
export const comboboxContentVariants = ['solid', 'soft'] as const;
export type ComboboxContentVariant = (typeof comboboxContentVariants)[number];

interface ComboboxContentSizeStyle {
  /** Around the list, inside the popup. */
  padding: string;
  itemHeight: string;
  /** Inline padding of items, group labels and separators: the check's room. */
  itemPadding: string;
  radius: string;
  itemRadius: string;
  /** The check's width and height. */
  iconSize: string;
  /** Step of the type scale for items. */
  text: string;
  /** Step of the type scale for group labels. */
  labelText: string;
}

/*
 * Radix Themes' Select content, with the room its items keep for the check
 * before and after them. Size 3 is size 2 with larger type, as in Select.
 */
const contentSizeStyles: Record<ComboboxSize, ComboboxContentSizeStyle> = {
  '1': {
    padding: 'var(--space-1)',
    itemHeight: 'var(--space-5)',
    itemPadding: 'calc(var(--space-5) / 1.2)',
    radius: 'var(--radius-3)',
    itemRadius: 'var(--radius-1)',
    iconSize: 'calc(8px * var(--scaling))',
    text: '1',
    labelText: '1',
  },
  '2': {
    padding: 'var(--space-2)',
    itemHeight: 'var(--space-6)',
    itemPadding: 'var(--space-5)',
    radius: 'var(--radius-4)',
    itemRadius: 'var(--radius-2)',
    iconSize: 'calc(10px * var(--scaling))',
    text: '2',
    labelText: '2',
  },
  '3': {
    padding: 'var(--space-2)',
    itemHeight: 'var(--space-6)',
    itemPadding: 'var(--space-5)',
    radius: 'var(--radius-4)',
    itemRadius: 'var(--radius-2)',
    iconSize: 'calc(10px * var(--scaling))',
    text: '3',
    labelText: '2',
  },
};

export const comboboxContentPropDefs: { size: PropDef<ComboboxSize, false> } = {
  /**
   * Padding, item height, corner radii and the check's size, as
   * `--combobox-*` properties combobox.css reads, and the items' type.
   */
  size: {
    className: 'size',
    properties: [],
    values: comboboxSizes,
    arbitrary: false,
    scope: '.st-ComboboxContent',
    rules: (size) => {
      const style = contentSizeStyles[size];
      return {
        '&': {
          '--combobox-content-padding': style.padding,
          '--combobox-content-border-radius': style.radius,
          '--combobox-item-height': style.itemHeight,
          '--combobox-item-padding': style.itemPadding,
          '--combobox-item-border-radius': style.itemRadius,
          '--combobox-icon-size': style.iconSize,
          'font-size': `var(--font-size-${style.text})`,
          'line-height': `var(--line-height-${style.text})`,
          'letter-spacing': `var(--letter-spacing-${style.text})`,
          '--combobox-label-font-size': `var(--font-size-${style.labelText})`,
          '--combobox-label-line-height': `var(--line-height-${style.labelText})`,
          '--combobox-label-letter-spacing': `var(--letter-spacing-${style.labelText})`,
        },
      };
    },
  },
};

interface ComboboxChipsSizeStyle {
  chipHeight: string;
  /** Step of the type scale for chips. */
  chipText: string;
  /** Between chips. */
  gap: string;
}

/*
 * Chips in the field: as tall as a Badge of the field's size, with the room
 * left above and below them all around the row.
 */
const chipsSizeStyles: Record<ComboboxSize, ComboboxChipsSizeStyle> = {
  '1': { chipHeight: 'var(--space-4)', chipText: '1', gap: 'var(--space-1)' },
  '2': { chipHeight: 'var(--space-5)', chipText: '1', gap: 'var(--space-1)' },
  '3': { chipHeight: 'var(--space-6)', chipText: '2', gap: 'var(--space-1)' },
};

export const comboboxInputGroupPropDefs: { size: PropDef<ComboboxSize, false> } = {
  /** The chips' height, gap and type, as `--combobox-chip*` properties combobox.css reads. */
  size: {
    className: 'size',
    properties: [],
    values: comboboxSizes,
    arbitrary: false,
    scope: '.st-ComboboxInputGroup',
    rules: (size) => {
      const style = chipsSizeStyles[size];
      return {
        '&': {
          '--combobox-chip-height': style.chipHeight,
          '--combobox-chips-gap': style.gap,
          '--combobox-chip-font-size': `var(--font-size-${style.chipText})`,
          '--combobox-chip-line-height': `var(--line-height-${style.chipText})`,
          '--combobox-chip-letter-spacing': `var(--letter-spacing-${style.chipText})`,
        },
      };
    },
  },
};

/** Radix Themes' defaults, where they differ from Base UI's. */
export const comboboxDefaults: {
  size: ComboboxSize;
  contentVariant: ComboboxContentVariant;
  align: 'start';
  sideOffset: number;
  collisionPadding: number;
} = {
  size: '2',
  contentVariant: 'solid',
  ...popperPositioningDefaults,
  // Select's content sits 4px off its trigger, closer than a popover's 8px.
  sideOffset: 4,
};
