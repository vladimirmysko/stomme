import type { PropDef } from '../../props/prop-def';

export const textAreaSizes = ['1', '2', '3'] as const;
export type TextAreaSize = (typeof textAreaSizes)[number];

export const textAreaVariants = ['classic', 'surface', 'soft'] as const;
export type TextAreaVariant = (typeof textAreaVariants)[number];

export const textAreaResizes = ['none', 'vertical', 'horizontal', 'both'] as const;
export type TextAreaResize = (typeof textAreaResizes)[number];

interface TextAreaSizeStyle {
  minHeight: string;
  radius: string;
  /** Padding of the text, inside the border. */
  paddingBlock: string;
  paddingInline: string;
  fontSize: string;
  lineHeight: string;
  letterSpacing: string;
}

/** Radix Themes' TextArea sizes: 48px, 64px and 80px tall at least. */
const sizeStyles: Record<TextAreaSize, TextAreaSizeStyle> = {
  '1': {
    minHeight: 'var(--space-8)',
    radius: 'var(--radius-2)',
    paddingBlock: 'calc(var(--space-1) - var(--text-area-border-width))',
    paddingInline: 'calc(var(--space-1) * 1.5 - var(--text-area-border-width))',
    fontSize: 'var(--font-size-1)',
    lineHeight: 'var(--line-height-1)',
    letterSpacing: 'var(--letter-spacing-1)',
  },
  '2': {
    minHeight: 'var(--space-9)',
    radius: 'var(--radius-2)',
    paddingBlock: 'calc(var(--space-1) * 1.5 - var(--text-area-border-width))',
    paddingInline: 'calc(var(--space-2) - var(--text-area-border-width))',
    fontSize: 'var(--font-size-2)',
    lineHeight: 'var(--line-height-2)',
    letterSpacing: 'var(--letter-spacing-2)',
  },
  '3': {
    minHeight: 'calc(var(--space-9) + var(--space-4))',
    radius: 'var(--radius-3)',
    paddingBlock: 'calc(var(--space-2) - var(--text-area-border-width))',
    paddingInline: 'calc(var(--space-3) - var(--text-area-border-width))',
    fontSize: 'var(--font-size-3)',
    lineHeight: 'var(--line-height-3)',
    letterSpacing: 'var(--letter-spacing-3)',
  },
};

export const textAreaPropDefs: {
  size: PropDef<TextAreaSize, false>;
  resize: PropDef<TextAreaResize, false>;
} = {
  /** Minimum height, type, padding and corner radius. */
  size: {
    className: 'size',
    properties: [],
    values: textAreaSizes,
    arbitrary: false,
    scope: '.st-TextAreaRoot',
    rules: (size) => {
      const style = sizeStyles[size];
      return {
        '&': {
          '--text-area-padding-block': style.paddingBlock,
          '--text-area-padding-inline': style.paddingInline,
          'min-height': style.minHeight,
          'border-radius': style.radius,
          'font-size': style.fontSize,
          'line-height': style.lineHeight,
          'letter-spacing': style.letterSpacing,
        },
      };
    },
  },
  /** Which way the box can be dragged larger. Set on the box, which clips its overflow. */
  resize: {
    className: 'resize',
    properties: ['resize'],
    values: textAreaResizes,
    arbitrary: false,
    scope: '.st-TextAreaRoot',
  },
};

export const textAreaDefaults: { size: TextAreaSize; variant: TextAreaVariant } = {
  size: '2',
  variant: 'surface',
};
