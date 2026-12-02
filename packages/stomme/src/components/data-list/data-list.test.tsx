import { cleanup, render, screen } from '@testing-library/react';
import * as React from 'react';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { addStyles } from '../../test/styles';
import { DataList } from '.';

afterEach(cleanup);

function List(props: DataList.RootProps) {
  return (
    <DataList.Root data-testid="root" {...props}>
      <DataList.Item data-testid="first">
        <DataList.Label data-testid="label">Name</DataList.Label>
        <DataList.Value data-testid="value">Ada</DataList.Value>
      </DataList.Item>
      <DataList.Item data-testid="last">
        <DataList.Label>Email</DataList.Label>
        <DataList.Value data-testid="last-value">ada@example.com</DataList.Value>
      </DataList.Item>
    </DataList.Root>
  );
}

describe('DataList', () => {
  it('renders a horizontal size 2 description list by default', () => {
    render(<List />);
    const root = screen.getByTestId('root');
    expect(root.tagName).toBe('DL');
    expect(root.className).toBe('st-Text st-DataListRoot st-r-orientation-horizontal st-r-size-2');
    expect(screen.getByTestId('first').tagName).toBe('DIV');
    expect(screen.getByTestId('first').className).toBe('st-DataListItem');
    expect(screen.getByTestId('label').tagName).toBe('DT');
    expect(screen.getByTestId('label').className).toBe('st-DataListLabel');
    expect(screen.getByTestId('value').tagName).toBe('DD');
    expect(screen.getByTestId('value').className).toBe('st-DataListValue');
  });

  it('maps the root, item and label props', () => {
    render(
      <DataList.Root
        data-testid="root"
        orientation={{ initial: 'vertical', md: 'horizontal' }}
        size="3"
        trim="both"
        mt="4"
        className="mine"
      >
        <DataList.Item data-testid="item" align={{ initial: 'center', md: 'start' }}>
          <DataList.Label
            data-testid="label"
            color="red"
            highContrast
            minWidth="88px"
            width={{ md: '10rem' }}
          >
            Status
          </DataList.Label>
          <DataList.Value>Active</DataList.Value>
        </DataList.Item>
      </DataList.Root>,
    );
    expect(screen.getByTestId('root').className).toBe(
      'st-Text st-DataListRoot st-r-orientation-vertical md:st-r-orientation-horizontal st-r-size-3 st-r-trim-both st-r-mt-4 mine',
    );
    expect(screen.getByTestId('item').className).toBe(
      'st-DataListItem st-r-ai-center md:st-r-ai-start',
    );
    const label = screen.getByTestId('label');
    expect(label.className).toBe('st-DataListLabel st-high-contrast md:st-r-w st-r-min-w');
    expect(label.dataset.accentColor).toBe('red');
    expect(label.style.getPropertyValue('--st-min-w')).toBe('88px');
    expect(label.style.getPropertyValue('--st-w-md')).toBe('10rem');
  });

  it('renders other elements and forwards refs', () => {
    const ref = React.createRef<HTMLDListElement>();
    render(
      <DataList.Root ref={ref} render={<div />} data-testid="root">
        <DataList.Item render={<section />} data-testid="item" />
      </DataList.Root>,
    );
    expect(ref.current).toBe(screen.getByTestId('root'));
    expect(ref.current?.tagName).toBe('DIV');
    expect(screen.getByTestId('item').tagName).toBe('SECTION');
  });
});

describe('DataList styles', () => {
  let removeStyles: () => void;
  beforeAll(() => {
    removeStyles = addStyles();
  });
  afterAll(() => {
    removeStyles();
  });

  function styleOf(testId: string) {
    return getComputedStyle(screen.getByTestId(testId));
  }

  it('lays a horizontal list out as a grid of rows aligned on the baseline', () => {
    render(
      <div className="stomme">
        <List />
      </div>,
    );
    expect(styleOf('root').display).toBe('grid');
    expect(styleOf('first').display).toBe('grid');
    expect(styleOf('first').alignItems).toBe('baseline');
    expect(styleOf('label').minWidth).toBe('120px');
    // The first item's value stays inside the list; the last one's too, at the bottom.
    expect(styleOf('value').marginTop).toBe('0px');
    expect(styleOf('value').marginLeft).toBe('0px');
    expect(styleOf('last-value').marginBottom).toBe('0px');
  });

  it('stacks label over value in a vertical list, with no reach', () => {
    render(
      <div className="stomme">
        <List orientation="vertical" />
      </div>,
    );
    expect([styleOf('root').display, styleOf('root').flexDirection]).toEqual(['flex', 'column']);
    expect([styleOf('first').display, styleOf('first').alignItems]).toEqual(['flex', 'normal']);
    expect(styleOf('label').minWidth).toBe('0px');
    expect(styleOf('last-value').marginTop).toBe('0px');
  });

  it('takes the orientation at the current breakpoint', () => {
    // jsdom's window is 1024px wide, so `md` applies.
    render(
      <div className="stomme">
        <List orientation={{ initial: 'vertical', md: 'horizontal' }} />
      </div>,
    );
    expect(styleOf('root').display).toBe('grid');
    expect(styleOf('label').minWidth).toBe('120px');
  });

  it('keeps an item alignment and a label width over the orientation', () => {
    render(
      <div className="stomme">
        <DataList.Root orientation={{ initial: 'vertical', md: 'horizontal' }}>
          <DataList.Item data-testid="item" align="center">
            <DataList.Label data-testid="label" minWidth="88px">
              Status
            </DataList.Label>
            <DataList.Value>Active</DataList.Value>
          </DataList.Item>
        </DataList.Root>
      </div>,
    );
    expect(styleOf('item').alignItems).toBe('center');
    expect(styleOf('label').minWidth).toBe('88px');
  });

  it.each([
    ['1', '12px', '12px', '16px'],
    ['2', '16px', '14px', '20px'],
    ['3', '20px', '16px', '24px'],
  ] as const)('size %s sets the gap and the type size', (size, gap, fontSize, lineHeight) => {
    render(
      <div className="stomme">
        <List size={size} />
      </div>,
    );
    const root = styleOf('root');
    expect([root.rowGap, root.columnGap]).toEqual([gap, gap]);
    expect([root.fontSize, root.lineHeight]).toEqual([fontSize, lineHeight]);
    // A row shares the root's gap between label and value.
    expect(styleOf('first').columnGap).toBe(gap);
  });

  it('trims the leading only at the ends asked for', () => {
    render(
      <div className="stomme">
        <List trim="start" />
      </div>,
    );
    expect(styleOf('first').marginTop).not.toBe('0px');
    expect(styleOf('last').marginBottom).toBe('0px');
  });
});
