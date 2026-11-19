/*
 * What Button shares with the buttons that will follow it (IconButton, …), as
 * in Radix Themes' BaseButton. Each button scopes its own `size` to its class,
 * since padding and gap differ, and starts from these declarations.
 */

export const buttonSizes = ['1', '2', '3', '4'] as const;
export type ButtonSize = (typeof buttonSizes)[number];

export const buttonVariants = ['classic', 'solid', 'soft', 'surface', 'outline', 'ghost'] as const;
export type ButtonVariant = (typeof buttonVariants)[number];

const radiusSteps: Record<ButtonSize, string> = { '1': '1', '2': '2', '3': '3', '4': '4' };
const heights: Record<ButtonSize, string> = { '1': '5', '2': '6', '3': '7', '4': '8' };

/** The sizes radix-ui.com gives icons in buttons (its `buttonSizeToIconSize`). */
const iconSizes: Record<ButtonSize, number> = { '1': 16, '2': 16, '3': 18, '4': 20 };

/** Height, corner radius, icon size and the classic variant's press offset of each size. */
export function baseButtonSizeDeclarations(size: ButtonSize): Record<string, string> {
  return {
    '--base-button-height': `var(--space-${heights[size]})`,
    '--base-button-icon-size': `calc(${iconSizes[size]}px * var(--scaling))`,
    '--base-button-classic-active-padding-top': size === '1' ? '1px' : '2px',
    'border-radius': `max(var(--radius-${radiusSteps[size]}), var(--radius-full))`,
  };
}

/** The Spinner that replaces a loading button's content. */
export const buttonSpinnerSizes: Record<ButtonSize, '1' | '2' | '3'> = {
  '1': '1',
  '2': '2',
  '3': '2',
  '4': '3',
};
