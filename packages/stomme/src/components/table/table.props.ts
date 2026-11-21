import type { PropDef } from '../../props/prop-def';

export const tableSizes = ['1', '2', '3'] as const;
export type TableSize = (typeof tableSizes)[number];

export const tableVariants = ['surface', 'ghost'] as const;
export type TableVariant = (typeof tableVariants)[number];

export const tableLayouts = ['auto', 'fixed'] as const;
export type TableLayout = (typeof tableLayouts)[number];

/** Which edge columns lose their outer padding. */
export const tableTrims = ['normal', 'start', 'end', 'both'] as const;
export type TableTrim = (typeof tableTrims)[number];

export const tableRowAligns = ['start', 'center', 'end', 'baseline'] as const;
export type TableRowAlign = (typeof tableRowAligns)[number];

export const tableCellJustifies = ['start', 'center', 'end'] as const;
export type TableCellJustify = (typeof tableCellJustifies)[number];

interface TableSizeStyle {
  radius: string;
  paddingY: string;
  paddingX: string;
  /** A cell's height: it grows with its content, so it works as a minimum. */
  minHeight: string;
  fontSize: string;
  lineHeight: string;
}

/** Radix Themes' Table sizes. */
const sizeStyles: Record<TableSize, TableSizeStyle> = {
  '1': {
    radius: 'var(--radius-3)',
    paddingY: 'var(--space-2)',
    paddingX: 'var(--space-2)',
    minHeight: 'calc(36px * var(--scaling))',
    fontSize: 'var(--font-size-2)',
    lineHeight: 'var(--line-height-2)',
  },
  '2': {
    radius: 'var(--radius-4)',
    paddingY: 'var(--space-3)',
    paddingX: 'var(--space-3)',
    minHeight: 'calc(44px * var(--scaling))',
    fontSize: 'var(--font-size-2)',
    lineHeight: 'var(--line-height-2)',
  },
  '3': {
    radius: 'var(--radius-4)',
    paddingY: 'var(--space-3)',
    paddingX: 'var(--space-4)',
    minHeight: 'var(--space-8)',
    fontSize: 'var(--font-size-3)',
    lineHeight: 'var(--line-height-3)',
  },
};

/*
 * `initial` makes the edge padding fall back to the size's (see table.css),
 * so `normal` at a wider breakpoint undoes a trim at a narrower one.
 */
const trimRules: Record<TableTrim, Record<string, string>> = {
  normal: { '--table-cell-padding-start': 'initial', '--table-cell-padding-end': 'initial' },
  start: { '--table-cell-padding-start': '0px', '--table-cell-padding-end': 'initial' },
  end: { '--table-cell-padding-start': 'initial', '--table-cell-padding-end': '0px' },
  both: { '--table-cell-padding-start': '0px', '--table-cell-padding-end': '0px' },
};

export const tableRootPropDefs: {
  size: PropDef<TableSize, false>;
  trim: PropDef<TableTrim, false>;
} = {
  /**
   * Cell padding and height, type size and the corner radius of the surface
   * variant, as `--table-*` custom properties table.css reads.
   */
  size: {
    className: 'size',
    properties: [],
    values: tableSizes,
    arbitrary: false,
    scope: '.st-TableRoot',
    rules: (size) => ({
      '&': {
        '--table-border-radius': sizeStyles[size].radius,
        '--table-cell-padding-y': sizeStyles[size].paddingY,
        '--table-cell-padding-x': sizeStyles[size].paddingX,
        '--table-cell-min-height': sizeStyles[size].minHeight,
        '--table-font-size': sizeStyles[size].fontSize,
        '--table-line-height': sizeStyles[size].lineHeight,
      },
    }),
  },
  /**
   * Drops the inline padding before the first column (`start`), after the
   * last (`end`) or both, so the content lines up with what is around the
   * table, as Text's `trim` does with its leading.
   */
  trim: {
    className: 'trim',
    properties: [],
    values: tableTrims,
    arbitrary: false,
    scope: '.st-TableRoot',
    rules: (trim) => ({ '&': trimRules[trim] }),
  },
};

export const tableLayoutPropDefs: { layout: PropDef<TableLayout, false> } = {
  /** The table's `table-layout`: `fixed` sizes columns from the first row alone. */
  layout: {
    className: 'tl',
    properties: ['table-layout'],
    values: tableLayouts,
    arbitrary: false,
  },
};

const verticalAligns: Record<TableRowAlign, string> = {
  start: 'top',
  center: 'middle',
  end: 'bottom',
  baseline: 'baseline',
};

export const tableRowPropDefs: { align: PropDef<TableRowAlign, false> } = {
  /** Vertical alignment of the row's cells. */
  align: {
    className: 'va',
    properties: ['vertical-align'],
    values: tableRowAligns,
    arbitrary: false,
    token: (align) => verticalAligns[align],
  },
};

export const tableCellPropDefs: { justify: PropDef<TableCellJustify, false> } = {
  /**
   * Horizontal alignment of the cell's content, as logical `text-align`
   * values. `center` shares Text's `st-r-ta-center` class.
   */
  justify: {
    className: 'ta',
    properties: ['text-align'],
    values: tableCellJustifies,
    arbitrary: false,
  },
};

export const tableDefaults: { size: TableSize; variant: TableVariant } = {
  size: '2',
  variant: 'ghost',
};
