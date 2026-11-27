import { renderElement } from '@ui-sdk/react/primitive';
import type * as React from 'react';

import { classNames } from '../../helpers/class-names';
import type { ElementProps } from '../../helpers/element-props';
import { extractProps } from '../../props/extract-props';
import { paddingPropDefs, sizePropDefs } from '../../props/layout.props';
import type { PropsOf } from '../../props/prop-def';
import { tableCellPropDefs, tableRowPropDefs } from './table.props';

/*
 * The parts of Table inside the `table`. They have no state and no
 * 'use client': `renderElement` runs no hooks, so they are server
 * components, as Box is (docs/decisions/0006-layout-components.md). Only
 * Table.Root, in table-root.tsx, is a client component.
 */

// Header and Body

export type TableHeaderProps = ElementProps<'thead'>;

/** The `thead`: the rows of column headers. */
export function TableHeader(props: TableHeaderProps): React.ReactElement {
  const { render, className, ...rest } = props;
  return renderElement(
    'thead',
    { ...rest, className: classNames('st-TableHeader', className) },
    render,
  );
}

export type TableBodyProps = ElementProps<'tbody'>;

/** The `tbody`: the rows of data. */
export function TableBody(props: TableBodyProps): React.ReactElement {
  const { render, className, ...rest } = props;
  return renderElement(
    'tbody',
    { ...rest, className: classNames('st-TableBody', className) },
    render,
  );
}

// Row

type TableRowOwnProps = PropsOf<typeof tableRowPropDefs>;

export interface TableRowProps
  extends Omit<ElementProps<'tr'>, keyof TableRowOwnProps>, TableRowOwnProps {}

/** A `tr`. `align` (`start`, `center`, `end`, `baseline`, responsive) aligns its cells vertically. */
export function TableRow(props: TableRowProps): React.ReactElement {
  const { render, ...rest } = props;
  return renderElement('tr', extractProps(rest, tableRowPropDefs, 'st-TableRow'), render);
}

// Cells

const cellPropDefs: typeof tableCellPropDefs &
  Pick<typeof sizePropDefs, 'width' | 'minWidth' | 'maxWidth'> &
  typeof paddingPropDefs = {
  ...tableCellPropDefs,
  width: sizePropDefs.width,
  minWidth: sizePropDefs.minWidth,
  maxWidth: sizePropDefs.maxWidth,
  ...paddingPropDefs,
};

type TableCellOwnProps = PropsOf<typeof cellPropDefs>;

export interface TableCellProps
  extends Omit<ElementProps<'td'>, keyof TableCellOwnProps>, TableCellOwnProps {}

/**
 * A `td`. `justify` (`start`, `center`, `end`), `width`, `minWidth`,
 * `maxWidth` and the padding props are responsive; padding replaces the
 * table's on that side.
 */
export function TableCell(props: TableCellProps): React.ReactElement {
  const { render, ...rest } = props;
  return renderElement('td', extractProps(rest, cellPropDefs, 'st-TableCell'), render);
}

export interface TableColumnHeaderCellProps
  extends Omit<ElementProps<'th'>, keyof TableCellOwnProps>, TableCellOwnProps {}

/** A `th` heading its column, in bold. It takes Cell's props. */
export function TableColumnHeaderCell(props: TableColumnHeaderCellProps): React.ReactElement {
  const { render, ...rest } = props;
  return renderElement(
    'th',
    extractProps(
      { scope: 'col', ...rest },
      cellPropDefs,
      classNames('st-TableCell', 'st-TableColumnHeaderCell'),
    ),
    render,
  );
}

export interface TableRowHeaderCellProps
  extends Omit<ElementProps<'th'>, keyof TableCellOwnProps>, TableCellOwnProps {}

/** A `th` heading its row, in the regular weight. It takes Cell's props. */
export function TableRowHeaderCell(props: TableRowHeaderCellProps): React.ReactElement {
  const { render, ...rest } = props;
  return renderElement(
    'th',
    extractProps(
      { scope: 'row', ...rest },
      cellPropDefs,
      classNames('st-TableCell', 'st-TableRowHeaderCell'),
    ),
    render,
  );
}
