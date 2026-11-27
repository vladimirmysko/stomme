import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { Radio, RadioGroup } from '@ui-sdk/react/radio';
import { afterEach, describe, expect, it } from 'vitest';

import { Theme, useThemeContext } from './theme';

afterEach(cleanup);

function Probe() {
  const theme = useThemeContext();
  return (
    <output data-testid="probe">{`${theme.accentColor}/${theme.resolvedGrayColor}/${theme.appearance}`}</output>
  );
}

/** The direction a Theme set, or `none`. */
function DirectionProbe() {
  const theme = useThemeContext();
  return <output data-testid="direction">{theme.dir ?? 'none'}</output>;
}

/** Three radios, the middle one checked. */
function Radios() {
  return (
    <RadioGroup aria-label="Side" defaultValue="b">
      <Radio value="a" aria-label="A" />
      <Radio value="b" aria-label="B" />
      <Radio value="c" aria-label="C" />
    </RadioGroup>
  );
}

/** Presses ArrowLeft on the middle radio and returns the name of the checked one. */
function pressArrowLeft(): string | null {
  const middle = screen.getByRole('radio', { name: 'B' });
  middle.focus();
  fireEvent.keyDown(middle, { key: 'ArrowLeft' });
  return screen.getByRole('radio', { checked: true }).getAttribute('aria-label');
}

describe('Theme', () => {
  it('renders the root theme with defaults', () => {
    render(<Theme data-testid="root" />);
    const root = screen.getByTestId('root');
    expect(root.className).toBe('stomme');
    expect(root.dataset).toMatchObject({
      isRootTheme: 'true',
      accentColor: 'indigo',
      grayColor: 'slate',
      hasBackground: 'true',
      panelBackground: 'translucent',
      radius: 'medium',
      scaling: '100%',
    });
  });

  it('resolves the gray from the accent when grayColor is auto', () => {
    render(<Theme data-testid="root" accentColor="grass" />);
    expect(screen.getByTestId('root').dataset.grayColor).toBe('olive');
  });

  it('adds the appearance class and keeps user classes', () => {
    render(<Theme data-testid="root" appearance="dark" className="app" />);
    expect(screen.getByTestId('root')).toHaveProperty('className', 'stomme dark app');
  });

  it('lets a nested theme inherit what it does not override', () => {
    render(
      <Theme accentColor="crimson" radius="large" appearance="dark">
        <Theme data-testid="nested" grayColor="sand">
          <Probe />
        </Theme>
      </Theme>,
    );
    const nested = screen.getByTestId('nested');
    expect(nested.dataset).toMatchObject({
      isRootTheme: 'false',
      accentColor: 'crimson',
      grayColor: 'sand',
      radius: 'large',
      hasBackground: 'false',
    });
    expect(nested.className).toBe('stomme');
    expect(screen.getByTestId('probe').textContent).toBe('crimson/sand/dark');
  });

  it('leaves the direction alone unless told', () => {
    render(
      <Theme data-testid="root">
        <DirectionProbe />
      </Theme>,
    );
    expect(screen.getByTestId('root').hasAttribute('dir')).toBe(false);
    expect(screen.getByTestId('direction').textContent).toBe('none');
  });

  it('sets dir, which nested themes inherit', () => {
    render(
      <Theme data-testid="root" dir="rtl">
        <Theme data-testid="nested">
          <DirectionProbe />
        </Theme>
      </Theme>,
    );
    expect(screen.getByTestId('root').getAttribute('dir')).toBe('rtl');
    // The nested Theme's element inherits it from the DOM; it doesn't repeat it.
    expect(screen.getByTestId('nested').hasAttribute('dir')).toBe(false);
    expect(screen.getByTestId('direction').textContent).toBe('rtl');
  });

  it('lets a nested theme switch the direction back', () => {
    render(
      <Theme dir="rtl">
        <Theme data-testid="nested" dir="ltr">
          <DirectionProbe />
        </Theme>
      </Theme>,
    );
    expect(screen.getByTestId('nested').getAttribute('dir')).toBe('ltr');
    expect(screen.getByTestId('direction').textContent).toBe('ltr');
  });

  it("mirrors ui-sdk's arrow keys through dir", () => {
    render(
      <Theme dir="rtl">
        <Radios />
      </Theme>,
    );
    expect(pressArrowLeft()).toBe('C');
  });

  it('keeps arrow keys left to right in a nested ltr theme', () => {
    render(
      <Theme dir="rtl">
        <Theme dir="ltr">
          <Radios />
        </Theme>
      </Theme>,
    );
    expect(pressArrowLeft()).toBe('A');
  });

  it('renders a different element through the render prop', () => {
    render(<Theme data-testid="root" render={<main />} />);
    expect(screen.getByTestId('root').tagName).toBe('MAIN');
  });

  it('throws when the context is read outside a theme', () => {
    expect(() => render(<Probe />)).toThrow(/within a `<Theme>`/);
  });
});
