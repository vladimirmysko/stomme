import type { PropDef } from '../../props/prop-def';
import {
  baseButtonSizeDeclarations,
  buttonSizes,
  type ButtonSize,
  type ButtonVariant,
} from '../base-button/base-button.props';

interface ButtonSizeStyle {
  gap: string;
  /** Inline padding of the variants with a fill or a border. */
  padding: string;
  ghostGap: string;
  ghostPaddingX: string;
  ghostPaddingY: string;
}

const sizeStyles: Record<ButtonSize, ButtonSizeStyle> = {
  '1': {
    gap: 'var(--space-1)',
    padding: 'var(--space-2)',
    ghostGap: 'var(--space-1)',
    ghostPaddingX: 'var(--space-2)',
    ghostPaddingY: 'var(--space-1)',
  },
  '2': {
    gap: 'var(--space-2)',
    padding: 'var(--space-3)',
    ghostGap: 'var(--space-1)',
    ghostPaddingX: 'var(--space-2)',
    ghostPaddingY: 'var(--space-1)',
  },
  '3': {
    gap: 'var(--space-3)',
    padding: 'var(--space-4)',
    ghostGap: 'var(--space-2)',
    ghostPaddingX: 'var(--space-3)',
    ghostPaddingY: 'calc(var(--space-1) * 1.5)',
  },
  '4': {
    gap: 'var(--space-3)',
    padding: 'var(--space-5)',
    ghostGap: 'var(--space-2)',
    ghostPaddingX: 'var(--space-4)',
    ghostPaddingY: 'var(--space-2)',
  },
};

/** The sizes radix-ui.com gives icons in buttons (its `buttonSizeToIconSize`). */
const iconSizes: Record<ButtonSize, number> = { '1': 16, '2': 16, '3': 18, '4': 20 };

export const buttonPropDefs: { size: PropDef<ButtonSize, false> } = {
  /** Height, type, padding and gap; a ghost button is padded only as far as its hover fill. */
  size: {
    className: 'size',
    properties: [],
    values: buttonSizes,
    arbitrary: false,
    scope: '.st-Button',
    rules: (size) => {
      const style = sizeStyles[size];
      return {
        '&': {
          ...baseButtonSizeDeclarations(size, iconSizes[size]),
          gap: style.gap,
          'font-size': `var(--font-size-${size})`,
          'line-height': `var(--line-height-${size})`,
          'letter-spacing': `var(--letter-spacing-${size})`,
        },
        '&:where(:not(.st-variant-ghost))': {
          'padding-left': style.padding,
          'padding-right': style.padding,
        },
        '&:where(.st-variant-ghost)': {
          gap: style.ghostGap,
          '--button-ghost-padding-x': style.ghostPaddingX,
          '--button-ghost-padding-y': style.ghostPaddingY,
        },
      };
    },
  },
};

export const buttonDefaults: { size: ButtonSize; variant: ButtonVariant } = {
  size: '2',
  variant: 'solid',
};
