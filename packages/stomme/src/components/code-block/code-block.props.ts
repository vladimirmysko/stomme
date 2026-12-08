import type { PropDef } from '../../props/prop-def';

export const codeBlockSizes = ['1', '2', '3'] as const;
export type CodeBlockSize = (typeof codeBlockSizes)[number];

export const codeBlockVariants = ['surface', 'soft', 'outline'] as const;
export type CodeBlockVariant = (typeof codeBlockVariants)[number];

interface CodeBlockSizeStyle {
  /** Space step of the padding around the code and at the ends of the header. */
  padding: string;
  /** Space step of the header's height. */
  headerHeight: string;
  radius: string;
  /** Step of the type scale for the code and the title. */
  text: string;
  /** Space step from the corner to a copy button placed straight in the root. */
  controlInset: string;
}

/*
 * Radix Themes has no code block; these follow its Callout and Card, whose
 * padding and radius grow a space step with each size.
 */
const sizeStyles: Record<CodeBlockSize, CodeBlockSizeStyle> = {
  '1': { padding: '3', headerHeight: '6', radius: '3', text: '1', controlInset: '2' },
  '2': { padding: '4', headerHeight: '7', radius: '4', text: '2', controlInset: '3' },
  '3': { padding: '5', headerHeight: '8', radius: '5', text: '3', controlInset: '4' },
};

export const codeBlockRootPropDefs: { size: PropDef<CodeBlockSize, false> } = {
  /*
   * Sets custom properties the parts read, in place of React context, so
   * every part but the copy button stays a server component, as in Callout.
   */
  size: {
    className: 'size',
    properties: [],
    values: codeBlockSizes,
    arbitrary: false,
    scope: '.st-CodeBlockRoot',
    rules: (size) => {
      const style = sizeStyles[size];
      return {
        '&': {
          'border-radius': `var(--radius-${style.radius})`,
          '--code-block-padding': `var(--space-${style.padding})`,
          '--code-block-header-height': `var(--space-${style.headerHeight})`,
          '--code-block-control-inset': `var(--space-${style.controlInset})`,
          '--code-block-font-size': `var(--font-size-${style.text})`,
          '--code-block-title-line-height': `var(--line-height-${style.text})`,
          '--code-block-title-letter-spacing': `var(--letter-spacing-${style.text})`,
        },
      };
    },
  },
};

export const codeBlockDefaults: {
  size: CodeBlockSize;
  variant: CodeBlockVariant;
  copiedDuration: number;
} = {
  size: '2',
  variant: 'surface',
  /** Milliseconds the copy button shows its check mark. */
  copiedDuration: 2000,
};
