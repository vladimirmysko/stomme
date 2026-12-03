import type { PropDef } from '../../props/prop-def';
import { popperPositioningDefaults } from '../base-popper/base-popper';
import { fieldSizes, type FieldSize } from '../field/field.props';

/** The field's sizes: the input is a text field, and the list follows it. */
export const autocompleteSizes: typeof fieldSizes = fieldSizes;
export type AutocompleteSize = FieldSize;

/** How the highlighted item is filled: Radix Themes' Select content variants. */
export const autocompleteContentVariants = ['solid', 'soft'] as const;
export type AutocompleteContentVariant = (typeof autocompleteContentVariants)[number];

interface AutocompleteContentSizeStyle {
  /** Around the list, inside the popup. */
  padding: string;
  itemHeight: string;
  /** Inline padding of items, group labels and separators. */
  itemPadding: string;
  radius: string;
  itemRadius: string;
  /** Step of the type scale for items. */
  text: string;
  /** Step of the type scale for group labels. */
  labelText: string;
}

/*
 * Radix Themes' Select content, without the room its items keep for the
 * check: an autocomplete has no selected item, so the padding is its menus'
 * (DropdownMenu without checkbox or radio items). Size 3 is size 2 with
 * larger type, as in Select.
 */
const contentSizeStyles: Record<AutocompleteSize, AutocompleteContentSizeStyle> = {
  '1': {
    padding: 'var(--space-1)',
    itemHeight: 'var(--space-5)',
    itemPadding: 'var(--space-2)',
    radius: 'var(--radius-3)',
    itemRadius: 'var(--radius-1)',
    text: '1',
    labelText: '1',
  },
  '2': {
    padding: 'var(--space-2)',
    itemHeight: 'var(--space-6)',
    itemPadding: 'var(--space-3)',
    radius: 'var(--radius-4)',
    itemRadius: 'var(--radius-2)',
    text: '2',
    labelText: '2',
  },
  '3': {
    padding: 'var(--space-2)',
    itemHeight: 'var(--space-6)',
    itemPadding: 'var(--space-3)',
    radius: 'var(--radius-4)',
    itemRadius: 'var(--radius-2)',
    text: '3',
    labelText: '2',
  },
};

export const autocompleteContentPropDefs: { size: PropDef<AutocompleteSize, false> } = {
  /**
   * Padding, item height and corner radii, as `--autocomplete-*` properties
   * autocomplete.css reads, and the items' type.
   */
  size: {
    className: 'size',
    properties: [],
    values: autocompleteSizes,
    arbitrary: false,
    scope: '.st-AutocompleteContent',
    rules: (size) => {
      const style = contentSizeStyles[size];
      return {
        '&': {
          '--autocomplete-content-padding': style.padding,
          '--autocomplete-content-border-radius': style.radius,
          '--autocomplete-item-height': style.itemHeight,
          '--autocomplete-item-padding': style.itemPadding,
          '--autocomplete-item-border-radius': style.itemRadius,
          'font-size': `var(--font-size-${style.text})`,
          'line-height': `var(--line-height-${style.text})`,
          'letter-spacing': `var(--letter-spacing-${style.text})`,
          '--autocomplete-label-font-size': `var(--font-size-${style.labelText})`,
          '--autocomplete-label-line-height': `var(--line-height-${style.labelText})`,
          '--autocomplete-label-letter-spacing': `var(--letter-spacing-${style.labelText})`,
        },
      };
    },
  },
};

/** Radix Themes' defaults, where they differ from Base UI's. */
export const autocompleteDefaults: {
  size: AutocompleteSize;
  contentVariant: AutocompleteContentVariant;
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
