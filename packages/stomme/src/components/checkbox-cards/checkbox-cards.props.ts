import type { PropDef } from '../../props/prop-def';
import { checkboxBoxSize, type CheckboxSize } from '../base-checkbox/base-checkbox.props';

export const checkboxCardsSizes = ['1', '2', '3'] as const;
export type CheckboxCardsSize = (typeof checkboxCardsSizes)[number];

export const checkboxCardsVariants = ['surface', 'classic'] as const;
export type CheckboxCardsVariant = (typeof checkboxCardsVariants)[number];

interface CheckboxCardsSizeStyle {
  text: string;
  paddingBlock: string;
  paddingInline: string;
  radius: string;
}

/** Radix Themes' CheckboxCards sizes: a card with one line of text is 40px, 48px or 64px tall. */
const sizeStyles: Record<CheckboxCardsSize, CheckboxCardsSizeStyle> = {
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

export const checkboxCardsRootPropDefs: { size: PropDef<CheckboxCardsSize, false> } = {
  /**
   * Text, padding and corner radius of the cards. Each card's checkbox gets
   * the same size through context; its box size is repeated here to reserve
   * room for it at the end of the card.
   */
  size: {
    className: 'size',
    properties: [],
    values: checkboxCardsSizes,
    arbitrary: false,
    scope: '.st-CheckboxCardsRoot',
    rules: (size) => {
      const style = sizeStyles[size];
      return {
        '&': {
          'font-size': `var(--font-size-${style.text})`,
          '--line-height': `var(--line-height-${style.text})`,
          '--letter-spacing': `var(--letter-spacing-${style.text})`,
          '--checkbox-cards-item-padding-block': style.paddingBlock,
          '--checkbox-cards-item-padding-inline': style.paddingInline,
          '--checkbox-cards-item-border-radius': `var(--radius-${style.radius})`,
          '--checkbox-cards-item-checkbox-size': checkboxBoxSize(size satisfies CheckboxSize),
        },
      };
    },
  },
};

export const checkboxCardsDefaults: {
  size: CheckboxCardsSize;
  variant: CheckboxCardsVariant;
  columns: string;
  gap: '4';
} = {
  size: '2',
  variant: 'surface',
  columns: 'repeat(auto-fit, minmax(200px, 1fr))',
  gap: '4',
};
