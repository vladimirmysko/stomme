import { useDirection } from '@base-ui/react/direction-provider';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Theme, useThemeContext } from './theme';

afterEach(cleanup);

function Probe() {
  const theme = useThemeContext();
  return (
    <output data-testid="probe">{`${theme.accentColor}/${theme.resolvedGrayColor}/${theme.appearance}`}</output>
  );
}

/** Base UI's direction, then the Theme's (`none` when no Theme sets one). */
function DirectionProbe() {
  const direction = useDirection();
  const theme = useThemeContext();
  return <output data-testid="direction">{`${direction}/${theme.dir ?? 'none'}`}</output>;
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
    expect(screen.getByTestId('direction').textContent).toBe('ltr/none');
  });

  it("sets dir and Base UI's direction, which nested themes inherit", () => {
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
    expect(screen.getByTestId('direction').textContent).toBe('rtl/rtl');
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
    expect(screen.getByTestId('direction').textContent).toBe('ltr/ltr');
  });

  it('renders a different element through the render prop', () => {
    render(<Theme data-testid="root" render={<main />} />);
    expect(screen.getByTestId('root').tagName).toBe('MAIN');
  });

  it('throws when the context is read outside a theme', () => {
    expect(() => render(<Probe />)).toThrow(/within a `<Theme>`/);
  });
});
