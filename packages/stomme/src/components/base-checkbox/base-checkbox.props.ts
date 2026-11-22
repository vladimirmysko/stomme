import type { PropDef } from '../../props/prop-def';

/*
 * What Checkbox, CheckboxGroup and CheckboxCards share, as in Radix Themes'
 * BaseCheckbox: the sizes and variants of the box itself.
 */

export const checkboxSizes = ['1', '2', '3'] as const;
export type CheckboxSize = (typeof checkboxSizes)[number];

export const checkboxVariants = ['classic', 'surface', 'soft'] as const;
export type CheckboxVariant = (typeof checkboxVariants)[number];

interface CheckboxSizeStyle {
  size: string;
  indicatorSize: number;
  radius: string;
}

/** Radix Themes' checkbox sizes: 14px, 16px and 20px at 100% scaling. */
const sizeStyles: Record<CheckboxSize, CheckboxSizeStyle> = {
  '1': {
    size: 'calc(var(--space-4) * 0.875)',
    indicatorSize: 9,
    radius: 'calc(var(--radius-1) * 0.875)',
  },
  '2': { size: 'var(--space-4)', indicatorSize: 10, radius: 'var(--radius-1)' },
  '3': {
    size: 'calc(var(--space-4) * 1.25)',
    indicatorSize: 12,
    radius: 'calc(var(--radius-1) * 1.25)',
  },
};

/** The width and height of the box at `size`. */
export function checkboxBoxSize(size: CheckboxSize): string {
  return sizeStyles[size].size;
}

function checkboxSizeDeclarations(size: CheckboxSize): Record<string, string> {
  const style = sizeStyles[size];
  return {
    '--checkbox-size': style.size,
    '--checkbox-indicator-size': `calc(${style.indicatorSize}px * var(--scaling))`,
    '--checkbox-border-radius': style.radius,
  };
}

export const baseCheckboxPropDefs: { size: PropDef<CheckboxSize, false> } = {
  /** `1` to `3`: a 14px, 16px or 20px box. */
  size: {
    className: 'size',
    properties: [],
    values: checkboxSizes,
    arbitrary: false,
    scope: '.st-BaseCheckbox',
    rules: (size) => ({ '&': checkboxSizeDeclarations(size) }),
  },
};

export const checkboxDefaults: { size: CheckboxSize; variant: CheckboxVariant } = {
  size: '2',
  variant: 'surface',
};
