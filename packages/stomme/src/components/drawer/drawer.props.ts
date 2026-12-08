import type { PropDef } from '../../props/prop-def';

export const drawerSizes = ['1', '2', '3', '4'] as const;
export type DrawerSize = (typeof drawerSizes)[number];

/** Radix Themes' Dialog padding and corner radius of each size, which Drawer shares. */
const sizeStyles: Record<DrawerSize, { padding: string; radius: string }> = {
  '1': { padding: 'var(--space-3)', radius: 'var(--radius-4)' },
  '2': { padding: 'var(--space-4)', radius: 'var(--radius-4)' },
  '3': { padding: 'var(--space-5)', radius: 'var(--radius-5)' },
  '4': { padding: 'var(--space-6)', radius: 'var(--radius-5)' },
};

export const drawerPopupPropDefs: { size: PropDef<DrawerSize, false> } = {
  /**
   * Padding and corner radius, as custom properties drawer.css reads.
   * `--drawer-content-padding` is Radix's Dialog name, for content that bleeds
   * to the drawer's edges.
   */
  size: {
    className: 'size',
    properties: [],
    values: drawerSizes,
    arbitrary: false,
    scope: '.st-DrawerPopup',
    rules: (size) => ({
      '&': {
        '--drawer-content-padding': sizeStyles[size].padding,
        '--drawer-content-border-radius': sizeStyles[size].radius,
      },
    }),
  },
};

export const drawerDefaults: { size: DrawerSize } = {
  size: '3',
};
