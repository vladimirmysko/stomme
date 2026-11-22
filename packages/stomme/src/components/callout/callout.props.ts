import type { PropDef } from '../../props/prop-def';

export const calloutSizes = ['1', '2', '3'] as const;
export type CalloutSize = (typeof calloutSizes)[number];

export const calloutVariants = ['soft', 'surface', 'outline'] as const;
export type CalloutVariant = (typeof calloutVariants)[number];

interface CalloutSizeStyle {
  rowGap: string;
  columnGap: string;
  padding: string;
  radius: string;
  /** Step of the type scale for Callout.Text, and for the height of Callout.Icon. */
  text: string;
}

/** Radix Themes' Callout sizes, unchanged. */
const sizeStyles: Record<CalloutSize, CalloutSizeStyle> = {
  '1': { rowGap: '2', columnGap: '2', padding: '3', radius: '3', text: '2' },
  '2': { rowGap: '2', columnGap: '3', padding: '4', radius: '4', text: '2' },
  '3': { rowGap: '3', columnGap: '4', padding: '5', radius: '5', text: '3' },
};

export const calloutRootPropDefs: { size: PropDef<CalloutSize, false> } = {
  /*
   * Besides the root's own spacing, a size sets the text step of Callout.Text
   * through custom properties, in place of the React context Radix uses, so
   * Callout stays a server component. A `size` on Callout.Text is a utility,
   * in a later layer, and wins. See docs/decisions/0018-callout.md.
   */
  size: {
    className: 'size',
    properties: [],
    values: calloutSizes,
    arbitrary: false,
    scope: '.st-CalloutRoot',
    rules: (size) => {
      const style = sizeStyles[size];
      return {
        '&': {
          'row-gap': `var(--space-${style.rowGap})`,
          'column-gap': `var(--space-${style.columnGap})`,
          padding: `var(--space-${style.padding})`,
          'border-radius': `var(--radius-${style.radius})`,
          '--callout-icon-height': `var(--line-height-${style.text})`,
          '--callout-text-font-size': `var(--font-size-${style.text})`,
          '--callout-text-line-height': `var(--line-height-${style.text})`,
          '--callout-text-letter-spacing': `var(--letter-spacing-${style.text})`,
        },
      };
    },
  },
};

export const calloutDefaults: { size: CalloutSize; variant: CalloutVariant } = {
  size: '2',
  variant: 'soft',
};
