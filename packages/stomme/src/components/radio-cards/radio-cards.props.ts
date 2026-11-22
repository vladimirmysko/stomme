import type { PropDef } from '../../props/prop-def';

export const radioCardsSizes = ['1', '2', '3'] as const;
export type RadioCardsSize = (typeof radioCardsSizes)[number];

export const radioCardsVariants = ['surface', 'classic'] as const;
export type RadioCardsVariant = (typeof radioCardsVariants)[number];

interface RadioCardsSizeStyle {
  text: string;
  paddingBlock: string;
  paddingInline: string;
  radius: string;
}

/** Radix Themes' RadioCards sizes: a card with one line of text is 40px, 48px or 64px tall. */
const sizeStyles: Record<RadioCardsSize, RadioCardsSizeStyle> = {
  '1': {
    text: '2',
    paddingBlock: 'calc(var(--space-3) / 1.2)',
    paddingInline: 'var(--space-3)',
    radius: '3',
  },
  '2': {
    text: '2',
    paddingBlock: 'calc(var(--space-4) * 0.875)',
    paddingInline: 'var(--space-4)',
    radius: '3',
  },
  '3': {
    text: '3',
    paddingBlock: 'calc(var(--space-5) / 1.2)',
    paddingInline: 'var(--space-5)',
    radius: '4',
  },
};

export const radioCardsRootPropDefs: { size: PropDef<RadioCardsSize, false> } = {
  /** Text, padding and corner radius of the cards. */
  size: {
    className: 'size',
    properties: [],
    values: radioCardsSizes,
    arbitrary: false,
    scope: '.st-RadioCardsRoot',
    rules: (size) => {
      const style = sizeStyles[size];
      return {
        '&': {
          'font-size': `var(--font-size-${style.text})`,
          '--line-height': `var(--line-height-${style.text})`,
          '--letter-spacing': `var(--letter-spacing-${style.text})`,
          '--radio-cards-item-padding-block': style.paddingBlock,
          '--radio-cards-item-padding-inline': style.paddingInline,
          '--radio-cards-item-border-radius': `var(--radius-${style.radius})`,
        },
      };
    },
  },
};

export const radioCardsDefaults: {
  size: RadioCardsSize;
  variant: RadioCardsVariant;
  columns: string;
  gap: '4';
} = {
  size: '2',
  variant: 'surface',
  columns: 'repeat(auto-fit, minmax(160px, 1fr))',
  gap: '4',
};
