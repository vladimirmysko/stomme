import type { PropDef } from '../../props/prop-def';
import {
  baseButtonSizeDeclarations,
  buttonSizes,
  type ButtonSize,
  type ButtonVariant,
} from '../base-button/base-button.props';

/**
 * The sizes radix-ui.com gives icons in icon buttons: 15, 18 and 22px at sizes
 * 1 to 3. It shows no size 4; 26px keeps the icon at about the same share of
 * the button (0.55 of 48px). See docs/decisions/0010-icon-button.md.
 */
const iconSizes: Record<ButtonSize, number> = { '1': 15, '2': 18, '3': 22, '4': 26 };

/** A ghost icon button's padding, as far as its hover fill reaches. */
const ghostPaddings: Record<ButtonSize, string> = {
  '1': 'var(--space-1)',
  '2': 'calc(var(--space-1) * 1.5)',
  '3': 'var(--space-2)',
  '4': 'var(--space-3)',
};

export const iconButtonPropDefs: { size: PropDef<ButtonSize, false> } = {
  /** A square as tall as a Button of the same size; a ghost one is its icon plus padding. */
  size: {
    className: 'size',
    properties: [],
    values: buttonSizes,
    arbitrary: false,
    scope: '.st-IconButton',
    rules: (size) => ({
      '&': {
        ...baseButtonSizeDeclarations(size, iconSizes[size]),
        '--icon-button-ghost-padding': ghostPaddings[size],
      },
    }),
  },
};

export const iconButtonDefaults: { size: ButtonSize; variant: ButtonVariant } = {
  size: '2',
  variant: 'solid',
};
