import type { PropDef } from '../../props/prop-def';

export const fieldSizes = ['1', '2', '3'] as const;
export type FieldSize = (typeof fieldSizes)[number];

export const fieldVariants = ['classic', 'surface', 'soft'] as const;
export type FieldVariant = (typeof fieldVariants)[number];

/** The `type`s a text field takes: the textual ones, as in Radix Themes. */
export type FieldControlType =
  | 'date'
  | 'datetime-local'
  | 'email'
  | 'hidden'
  | 'month'
  | 'number'
  | 'password'
  | 'search'
  | 'tel'
  | 'text'
  | 'time'
  | 'url'
  | 'week';

interface FieldSizeStyle {
  height: string;
  /** Inline padding of the text, inside the border. */
  padding: string;
  radius: string;
  /** Chrome's calendar and clock icons. */
  nativeIconSize: string;
  /** A Stomme icon in a slot. */
  iconSize: number;
  slotGap: string;
  slotPadding: string;
  fontSize: string;
  letterSpacing: string;
  /** Keeps the text on the same baseline at size 2 when the layout is subpixel-sized. */
  inputPaddingBottom: string;
  /** Safari's credentials autofill icon. */
  decorationPaddingRight: string;
  decorationMarginRight: string;
}

/** Radix Themes' TextField sizes. Icons follow Button's at the same height. */
const sizeStyles: Record<FieldSize, FieldSizeStyle> = {
  '1': {
    height: 'var(--space-5)',
    padding: 'calc(var(--space-1) * 1.5 - var(--field-border-width))',
    radius: 'max(var(--radius-2), var(--radius-full))',
    nativeIconSize: 'var(--space-3)',
    iconSize: 16,
    slotGap: 'var(--space-2)',
    slotPadding: 'var(--space-1)',
    fontSize: 'var(--font-size-1)',
    letterSpacing: 'var(--letter-spacing-1)',
    inputPaddingBottom: '0px',
    decorationPaddingRight: '0px',
    decorationMarginRight: '-2px',
  },
  '2': {
    height: 'var(--space-6)',
    padding: 'calc(var(--space-2) - var(--field-border-width))',
    radius: 'max(var(--radius-2), var(--radius-full))',
    nativeIconSize: 'var(--space-4)',
    iconSize: 16,
    slotGap: 'var(--space-2)',
    slotPadding: 'var(--space-2)',
    fontSize: 'var(--font-size-2)',
    letterSpacing: 'var(--letter-spacing-2)',
    inputPaddingBottom: '0.5px',
    decorationPaddingRight: '2px',
    decorationMarginRight: '0px',
  },
  '3': {
    height: 'var(--space-7)',
    padding: 'calc(var(--space-3) - var(--field-border-width))',
    radius: 'max(var(--radius-3), var(--radius-full))',
    nativeIconSize: 'var(--space-4)',
    iconSize: 18,
    slotGap: 'var(--space-3)',
    slotPadding: 'var(--space-3)',
    fontSize: 'var(--font-size-3)',
    letterSpacing: 'var(--letter-spacing-3)',
    inputPaddingBottom: '0px',
    decorationPaddingRight: '5px',
    decorationMarginRight: '0px',
  },
};

export const fieldControlPropDefs: { size: PropDef<FieldSize, false> } = {
  /**
   * Height, type, padding and corner radius. Everything but the type is a
   * custom property that field.css reads, so the slots' own padding and gap
   * utilities still win over a size set at a larger breakpoint.
   */
  size: {
    className: 'size',
    properties: [],
    values: fieldSizes,
    arbitrary: false,
    scope: '.st-FieldControl',
    rules: (size) => {
      const style = sizeStyles[size];
      return {
        '&': {
          '--field-height': style.height,
          '--field-padding': style.padding,
          '--field-border-radius': style.radius,
          '--field-native-icon-size': style.nativeIconSize,
          '--field-icon-size': `calc(${style.iconSize}px * var(--scaling))`,
          '--field-slot-gap': style.slotGap,
          '--field-slot-padding': style.slotPadding,
          '--field-input-padding-bottom': style.inputPaddingBottom,
          '--field-decoration-padding-right': style.decorationPaddingRight,
          '--field-decoration-margin-right': style.decorationMarginRight,
          'font-size': style.fontSize,
          'letter-spacing': style.letterSpacing,
        },
      };
    },
  },
};

export const fieldDefaults: { size: FieldSize; variant: FieldVariant } = {
  size: '2',
  variant: 'surface',
};
