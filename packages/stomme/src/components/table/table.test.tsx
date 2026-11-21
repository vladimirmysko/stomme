import { cleanup, render, screen, within } from '@testing-library/react';
import * as React from 'react';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { Table } from '.';
import { addStyles } from '../../test/styles';
import { Theme } from '../theme';

afterEach(cleanup);

function Example(props: { root?: Partial<Table.RootProps>; cell?: Partial<Table.CellProps> }) {
  return (
    <Theme>
      <Table.Root aria-label="Users" {...props.root}>
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeaderCell>Full name</Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell>Email</Table.ColumnHeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          <Table.Row>
            <Table.RowHeaderCell>Danilo Sousa</Table.RowHeaderCell>
            <Table.Cell {...props.cell}>danilo@example.com</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>
    </Theme>
  );
}

describe('Table', () => {
  it('renders a named table with column and row headers', () => {
    render(<Example />);
    const table = screen.getByRole('table', { name: 'Users' });
    expect(table.tagName).toBe('TABLE');
    const columns = within(table).getAllByRole('columnheader');
    expect(columns.map((cell) => cell.getAttribute('scope'))).toEqual(['col', 'col']);
    const row = within(table).getByRole('rowheader', { name: 'Danilo Sousa' });
    expect(row.getAttribute('scope')).toBe('row');
    expect(within(table).getByRole('cell').textContent).toBe('danilo@example.com');
  });

  it('puts the table in a scroll area inside the root', () => {
    render(<Example />);
    const table = screen.getByRole('table');
    expect(table.className).toBe('st-TableRootTable');
    const content = table.parentElement;
    expect(content?.className).toBe('st-ScrollAreaContent');
    const viewport = content?.parentElement;
    expect(viewport?.className).toContain('st-ScrollAreaViewport');
    const scrollArea = viewport?.parentElement;
    expect(scrollArea?.className).toBe('st-ScrollAreaRoot');
    const root = scrollArea?.parentElement;
    expect(root?.className).toBe('st-TableRoot st-variant-ghost st-r-size-2');
    // The name belongs to the table, not to the frame.
    expect(root?.hasAttribute('aria-label')).toBe(false);
  });

  it('maps the root props to the frame, and layout to the table', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <Example
        root={{
          ref,
          size: { initial: '1', md: '3' },
          variant: 'surface',
          layout: { initial: 'auto', sm: 'fixed' },
          mt: '4',
          className: 'mine',
          id: 'users',
        }}
      />,
    );
    const root = document.getElementById('users');
    expect(ref.current).toBe(root);
    expect(root?.className).toBe(
      'st-TableRoot st-variant-surface st-r-size-1 md:st-r-size-3 st-r-mt-4 mine',
    );
    expect(screen.getByRole('table').className).toBe(
      'st-TableRootTable st-r-tl-auto sm:st-r-tl-fixed',
    );
  });

  it('renders the root as another element', () => {
    render(<Example root={{ render: <section /> }} />);
    expect(screen.getByRole('table').closest('.st-TableRoot')?.tagName).toBe('SECTION');
  });

  it('maps row and cell props to utilities', () => {
    render(
      <Table.Root>
        <Table.Body>
          <Table.Row align={{ initial: 'center', lg: 'baseline' }}>
            <Table.Cell justify="end" width="120px" maxWidth="50%" px="1" pt="5">
              1
            </Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>,
    );
    const cell = screen.getByRole('cell');
    expect(cell.className).toBe('st-TableCell st-r-ta-end st-r-w st-r-max-w st-r-px-1 st-r-pt-5');
    expect(cell.style.getPropertyValue('--st-w')).toBe('120px');
    expect(cell.style.getPropertyValue('--st-max-w')).toBe('50%');
    expect(screen.getByRole('row').className).toBe(
      'st-TableRow st-r-va-center lg:st-r-va-baseline',
    );
  });

  it('lets a header cell change its scope and element', () => {
    render(
      <Table.Root>
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeaderCell scope="colgroup" colSpan={2}>
              Name
            </Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell render={<td />}>Actions</Table.ColumnHeaderCell>
          </Table.Row>
        </Table.Header>
      </Table.Root>,
    );
    const group = screen.getByRole('columnheader', { name: 'Name' });
    expect(group.getAttribute('scope')).toBe('colgroup');
    expect(group.getAttribute('colspan')).toBe('2');
    const actions = screen.getByText('Actions');
    expect(actions.tagName).toBe('TD');
    expect(actions.className).toBe('st-TableCell st-TableColumnHeaderCell');
  });

  describe('styles', () => {
    let removeStyles: () => void;
    beforeAll(() => {
      removeStyles = addStyles();
    });
    afterAll(() => {
      removeStyles();
    });

    it('pads and sizes cells by the size', () => {
      render(<Example root={{ size: '3' }} />);
      const cell = screen.getByRole('cell');
      const style = getComputedStyle(cell);
      expect(style.paddingTop).toBe('12px');
      expect(style.paddingLeft).toBe('16px');
      expect(style.height).toBe('48px');
      expect(getComputedStyle(screen.getByRole('table')).fontSize).toBe('16px');
    });

    it('lets padding props replace the size padding on their side', () => {
      render(<Example cell={{ pl: '0', pt: '1' }} />);
      const style = getComputedStyle(screen.getByRole('cell'));
      expect([style.paddingTop, style.paddingRight, style.paddingLeft]).toEqual([
        '4px',
        '12px',
        '0px',
      ]);
    });

    /** Left and right padding of the first and the last cell of the body row. */
    function edgePadding(): string[] {
      const first = getComputedStyle(screen.getByRole('rowheader'));
      const last = getComputedStyle(screen.getByRole('cell'));
      return [first.paddingLeft, first.paddingRight, last.paddingLeft, last.paddingRight];
    }

    it('keeps the padding of the edge columns by default', () => {
      render(<Example />);
      expect(edgePadding()).toEqual(['12px', '12px', '12px', '12px']);
    });

    it.each([
      ['start', ['0px', '12px', '12px', '12px']],
      ['end', ['12px', '12px', '12px', '0px']],
      ['both', ['0px', '12px', '12px', '0px']],
    ] as const)('trims the %s edge', (trim, expected) => {
      render(<Example root={{ trim }} />);
      expect(edgePadding()).toEqual(expected);
      const header = getComputedStyle(screen.getByRole('columnheader', { name: 'Full name' }));
      expect(header.paddingLeft).toBe(expected[0]);
    });

    it('trims responsively', () => {
      // jsdom's window is 1024px wide, so `md` applies and `lg` doesn't.
      render(<Example root={{ trim: { initial: 'both', md: 'normal', lg: 'start' } }} />);
      expect(edgePadding()).toEqual(['12px', '12px', '12px', '12px']);
      cleanup();
      render(<Example root={{ trim: { initial: 'normal', md: 'end' } }} />);
      expect(edgePadding()).toEqual(['12px', '12px', '12px', '0px']);
    });

    it('lets padding props on a cell beat the trim', () => {
      render(<Example root={{ trim: 'both' }} cell={{ pr: '1' }} />);
      expect(edgePadding()).toEqual(['0px', '12px', '12px', '4px']);
    });

    it('takes any edge padding from the custom properties', () => {
      const style = { '--table-cell-padding-start': '2px' } as React.CSSProperties;
      render(<Example root={{ style }} />);
      expect(edgePadding()).toEqual(['2px', '12px', '12px', '12px']);
    });

    it('fills the surface header and drops the rule under the last row', () => {
      // The colour scales aren't loaded; stand-ins for the two the table reads.
      const colors = { '--gray-a2': 'rgb(1, 1, 1)', '--gray-a5': 'rgb(5, 5, 5)' };
      render(
        <div style={colors as React.CSSProperties}>
          <Example root={{ variant: 'surface' }} />
        </div>,
      );
      const header = getComputedStyle(screen.getByRole('columnheader', { name: 'Full name' }));
      expect(header.backgroundColor).toBe('rgb(1, 1, 1)');
      expect(header.boxShadow).toBe('rgb(5, 5, 5) 0px -1px inset');
      const rowHeader = getComputedStyle(screen.getByRole('rowheader'));
      expect(rowHeader.backgroundColor).toBe('rgba(0, 0, 0, 0)');
      expect(rowHeader.boxShadow).toBe('none');
    });

    it('keeps the rule under the last row in the ghost variant', () => {
      render(
        <div style={{ '--gray-a5': 'rgb(5, 5, 5)' } as React.CSSProperties}>
          <Example />
        </div>,
      );
      expect(getComputedStyle(screen.getByRole('cell')).boxShadow).toBe(
        'rgb(5, 5, 5) 0px -1px inset',
      );
    });
  });
});
