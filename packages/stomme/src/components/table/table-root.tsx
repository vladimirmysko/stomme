'use client';

import { renderElement } from '@ui-sdk/react/primitive';
import type * as React from 'react';

import { classNames } from '../../helpers/class-names';
import type { ElementProps } from '../../helpers/element-props';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import { ScrollArea } from '../scroll-area/scroll-area';
import {
  tableDefaults,
  tableLayoutPropDefs,
  tableRootPropDefs,
  type TableLayout,
  type TableSize,
  type TableTrim,
  type TableVariant,
} from './table.props';

/*
 * The only part of Table with state: Base UI's ScrollArea, which lets a wide
 * table scroll sideways inside its frame. The other parts are server
 * components, in table.tsx. See docs/decisions/0015-table.md.
 */

const rootPropDefs = { ...tableRootPropDefs, ...marginPropDefs };

type TableRootOwnProps = MarginProps & {
  /** `1` to `3`, responsive: cell padding and height, and type size. `2` by default. */
  size?: Responsive<TableSize> | undefined;
  /**
   * Drop the inline padding before the first column (`start`), after the last
   * (`end`) or `both`, responsive, so the content lines up with what is around
   * the table. `normal` keeps it.
   */
  trim?: Responsive<TableTrim> | undefined;
  /** `ghost` (the default) has rules between rows only; `surface` adds a panel and a frame. */
  variant?: TableVariant | undefined;
  /** The table's `table-layout`, responsive. `fixed` sizes columns from the first row alone. */
  layout?: Responsive<TableLayout> | undefined;
};

export interface TableRootProps
  extends Omit<ElementProps<'div'>, keyof TableRootOwnProps>, TableRootOwnProps {}

/**
 * A `table` in a frame that scrolls sideways when the table is wider than it.
 * Props, `ref` and `render` go to the frame, a `div`, except `layout` and the
 * accessible name and description (`aria-label`, `aria-labelledby`,
 * `aria-describedby`), which go to the `table`.
 */
export function TableRoot(props: TableRootProps): React.ReactElement {
  const {
    render,
    children,
    size = tableDefaults.size,
    variant = tableDefaults.variant,
    layout,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
    'aria-describedby': ariaDescribedBy,
    ...rest
  } = props;
  const table = extractProps(
    { layout, className: undefined },
    tableLayoutPropDefs,
    'st-TableRootTable',
  );
  return renderElement(
    'div',
    extractProps(
      {
        ...rest,
        size,
        children: (
          <ScrollArea>
            <table
              className={table.className}
              aria-label={ariaLabel}
              aria-labelledby={ariaLabelledBy}
              aria-describedby={ariaDescribedBy}
            >
              {children}
            </table>
          </ScrollArea>
        ),
      },
      rootPropDefs,
      classNames('st-TableRoot', `st-variant-${variant}`),
    ),
    render,
  );
}
