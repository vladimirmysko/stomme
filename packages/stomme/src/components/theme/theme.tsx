'use client';

import { DirectionProvider, useDirection } from '@base-ui/react/direction-provider';
import { Tooltip as BaseUITooltip } from '@base-ui/react/tooltip';
import { useRender } from '@base-ui/react/use-render';
import * as React from 'react';

import { getNaturalGray, type GrayColor } from '../../colors';
import { classNames } from '../../helpers/class-names';
import { tooltipDefaults } from '../tooltip/tooltip.props';
import { themeDefaults, type ThemeDirection, type ThemeOptions } from './theme.props';

export interface ThemeContextValue extends ThemeOptions {
  /** The gray actually in use, with `auto` resolved. */
  resolvedGrayColor: GrayColor;
  /** The direction set by this Theme or the nearest one above that sets one. */
  dir: ThemeDirection | undefined;
}

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

/** Settings of the nearest Theme. Throws outside of one. */
export function useThemeContext(): ThemeContextValue {
  const context = React.useContext(ThemeContext);
  if (context === null) {
    throw new Error('`useThemeContext` must be used within a `<Theme>`.');
  }
  return context;
}

/**
 * Settings of the nearest Theme, or `null` outside of one. Internal: portalled
 * popups use it to carry the Theme into the portal.
 */
export function useOptionalThemeContext(): ThemeContextValue | null {
  return React.useContext(ThemeContext);
}

export interface ThemeProps
  extends Omit<useRender.ComponentProps<'div'>, 'dir'>, Partial<ThemeOptions> {
  /**
   * Text direction of everything inside: sets `dir` on the Theme's element,
   * which mirrors Stomme's direction-dependent styles, and Base UI's
   * `DirectionProvider`, which mirrors arrow-key navigation and the like. A
   * nested Theme inherits it. Unset, CSS follows the nearest `dir` attribute
   * and Base UI the nearest `DirectionProvider` (left to right by default).
   */
  dir?: ThemeDirection | undefined;
  /**
   * Paint `--color-background` behind the Theme. Defaults to `true` for the root
   * Theme and for a nested Theme that sets its own appearance.
   */
  hasBackground?: boolean;
}

/**
 * Sets the design tokens for everything inside it. Wrap the app in one; nest
 * more to restyle a subtree. A nested Theme inherits every setting it doesn't
 * override from its parent.
 */
export function Theme(props: ThemeProps): React.ReactElement {
  const parent = React.useContext(ThemeContext);
  const isRoot = parent === null;
  const outerDirection = useDirection();
  const inherited = parent ?? themeDefaults;

  const {
    render,
    ref,
    appearance = isRoot ? themeDefaults.appearance : 'inherit',
    accentColor = inherited.accentColor,
    grayColor = inherited.grayColor,
    radius = inherited.radius,
    scaling = inherited.scaling,
    panelBackground = inherited.panelBackground,
    hasBackground = isRoot || appearance !== 'inherit',
    dir,
    className,
    ...elementProps
  } = props;

  const resolvedGrayColor = grayColor === 'auto' ? getNaturalGray(accentColor) : grayColor;

  const context = React.useMemo<ThemeContextValue>(
    () => ({
      // `inherit` on a nested Theme means "whatever the parent resolved to".
      appearance: appearance === 'inherit' && parent ? parent.appearance : appearance,
      accentColor,
      grayColor,
      resolvedGrayColor,
      radius,
      scaling,
      panelBackground,
      dir: dir ?? parent?.dir,
    }),
    [
      appearance,
      parent,
      accentColor,
      grayColor,
      resolvedGrayColor,
      radius,
      scaling,
      panelBackground,
      dir,
    ],
  );

  const element = useRender({
    render,
    ref,
    props: {
      ...elementProps,
      dir,
      className: classNames('stomme', appearance !== 'inherit' && appearance, className),
      // The tokens hang off these attributes, so they always win over user props.
      'data-is-root-theme': isRoot ? 'true' : 'false',
      'data-accent-color': accentColor,
      'data-gray-color': resolvedGrayColor,
      'data-has-background': hasBackground ? 'true' : 'false',
      'data-panel-background': panelBackground,
      'data-radius': radius,
      'data-scaling': scaling,
    },
  });

  // Always rendered, so setting `dir` later doesn't remount the subtree.
  const directed = (
    <DirectionProvider direction={dir ?? outerDirection}>{element}</DirectionProvider>
  );
  return (
    <ThemeContext.Provider value={context}>
      {isRoot ? (
        // As in Radix Themes, the root Theme sets the tooltips' delay and groups them.
        <BaseUITooltip.Provider delay={tooltipDefaults.delay} timeout={tooltipDefaults.timeout}>
          {directed}
        </BaseUITooltip.Provider>
      ) : (
        directed
      )}
    </ThemeContext.Provider>
  );
}
