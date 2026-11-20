import type { PropDef } from '../../props/prop-def';

/*
 * What AlertDialog shares with the Dialog to come, as in Radix Themes'
 * BaseDialog. Both have the same sizes, so `size` is scoped to the shared
 * popup class rather than to each component.
 */

export const dialogSizes = ['1', '2', '3', '4'] as const;
export type DialogSize = (typeof dialogSizes)[number];

/** Where the popup sits when it is shorter than the viewport. */
export const dialogAligns = ['start', 'center'] as const;
export type DialogAlign = (typeof dialogAligns)[number];

/** Radix Themes' padding and corner radius of each size. */
const sizeStyles: Record<DialogSize, { padding: string; radius: string }> = {
  '1': { padding: 'var(--space-3)', radius: 'var(--radius-4)' },
  '2': { padding: 'var(--space-4)', radius: 'var(--radius-4)' },
  '3': { padding: 'var(--space-5)', radius: 'var(--radius-5)' },
  '4': { padding: 'var(--space-6)', radius: 'var(--radius-5)' },
};

export const baseDialogPopupPropDefs: { size: PropDef<DialogSize, false> } = {
  /**
   * Padding and corner radius, as custom properties base-dialog.css reads.
   * `--dialog-content-padding` is Radix's name, for content that bleeds to the
   * popup's edges.
   */
  size: {
    className: 'size',
    properties: [],
    values: dialogSizes,
    arbitrary: false,
    scope: '.st-BaseDialogPopup',
    rules: (size) => ({
      '&': {
        '--dialog-content-padding': sizeStyles[size].padding,
        '--dialog-content-border-radius': sizeStyles[size].radius,
      },
    }),
  },
};

export const dialogDefaults: { size: DialogSize; align: DialogAlign } = {
  size: '3',
  align: 'center',
};
