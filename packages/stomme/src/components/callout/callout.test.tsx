import { cleanup, render, screen } from '@testing-library/react';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { addStyles, margins } from '../../test/styles';
import { Callout } from '.';

afterEach(cleanup);

describe('Callout', () => {
  it('renders a size 2 soft div in the Theme accent by default', () => {
    render(
      <Callout.Root data-testid="root">
        <Callout.Icon data-testid="icon">i</Callout.Icon>
        <Callout.Text>Saved.</Callout.Text>
      </Callout.Root>,
    );
    const root = screen.getByTestId('root');
    expect(root.tagName).toBe('DIV');
    expect(root.className).toBe('st-CalloutRoot st-variant-soft st-r-size-2');
    expect(root.hasAttribute('data-accent-color')).toBe(false);
    expect(screen.getByTestId('icon').className).toBe('st-CalloutIcon');
    const text = screen.getByText('Saved.');
    expect(text.tagName).toBe('P');
    expect(text.className).toBe('st-Text st-CalloutText');
  });

  it('maps size, variant, colour, contrast and margins', () => {
    render(
      <Callout.Root
        data-testid="root"
        size={{ initial: '1', md: '3' }}
        variant="surface"
        color="red"
        highContrast
        mb="4"
        role="alert"
        className="mine"
      />,
    );
    const root = screen.getByRole('alert');
    expect(root.className).toBe(
      'st-CalloutRoot st-variant-surface st-high-contrast st-r-size-1 md:st-r-size-3 st-r-mb-4 mine',
    );
    expect(root.dataset.accentColor).toBe('red');
  });

  it('passes Text props through Callout.Text and renders other elements', () => {
    render(
      <Callout.Root render={<section />} data-testid="root">
        <Callout.Icon render={<span />} data-testid="icon" />
        <Callout.Text size="1" weight="bold" render={<div />} className="mine">
          Note
        </Callout.Text>
      </Callout.Root>,
    );
    expect(screen.getByTestId('root').tagName).toBe('SECTION');
    expect(screen.getByTestId('icon').tagName).toBe('SPAN');
    const text = screen.getByText('Note');
    expect(text.tagName).toBe('DIV');
    expect(text.className).toBe('st-Text st-r-size-1 st-r-weight-bold st-CalloutText mine');
  });
});

describe('Callout styles', () => {
  let removeStyles: () => void;
  beforeAll(() => {
    removeStyles = addStyles();
  });
  afterAll(() => {
    removeStyles();
  });

  it.each([
    ['1', '12px', '8px', '8px', '14px', '20px'],
    ['2', '16px', '8px', '12px', '14px', '20px'],
    ['3', '24px', '12px', '16px', '16px', '24px'],
  ] as const)(
    'size %s sets the padding, gaps and the text and icon size',
    (size, padding, rowGap, columnGap, fontSize, lineHeight) => {
      render(
        <div className="stomme">
          <Callout.Root data-testid="root" size={size}>
            <Callout.Icon data-testid="icon" />
            <Callout.Text>Text</Callout.Text>
          </Callout.Root>
        </div>,
      );
      const root = getComputedStyle(screen.getByTestId('root'));
      expect(root.padding).toBe(padding);
      expect(root.rowGap).toBe(rowGap);
      expect(root.columnGap).toBe(columnGap);
      expect(getComputedStyle(screen.getByTestId('icon')).height).toBe(lineHeight);
      const text = getComputedStyle(screen.getByText('Text'));
      expect(text.fontSize).toBe(fontSize);
      expect(text.lineHeight).toBe(lineHeight);
    },
  );

  it('lets a size on Callout.Text win over the root', () => {
    render(
      <div className="stomme">
        <Callout.Root size="3">
          <Callout.Text size="1">Text</Callout.Text>
        </Callout.Root>
      </div>,
    );
    const text = getComputedStyle(screen.getByText('Text'));
    expect(text.fontSize).toBe('12px');
    expect(text.lineHeight).toBe('16px');
  });

  it('puts the icon in its own column and everything else beside it', () => {
    render(
      <div className="stomme">
        <Callout.Root>
          <Callout.Icon data-testid="icon" />
          <Callout.Text>Text</Callout.Text>
        </Callout.Root>
      </div>,
    );
    expect(getComputedStyle(screen.getByTestId('icon')).gridColumnStart).toBe('-2');
    expect(getComputedStyle(screen.getByText('Text')).gridColumnStart).toBe('-1');
  });

  it('keeps the margins of the root', () => {
    render(
      <div className="stomme">
        <Callout.Root data-testid="root" mt="2" />
      </div>,
    );
    expect(margins(screen.getByTestId('root'))).toBe('8px 0px 0px 0px');
  });
});
