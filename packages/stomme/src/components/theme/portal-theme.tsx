'use client';

import type * as React from 'react';

import { classNames } from '../../helpers/class-names';
import { Theme, useOptionalThemeContext } from './theme';

/**
 * Brings the tokens of the Theme a popup was rendered in into its portal,
 * which leaves the Theme's element behind. A nested Theme only sets the
 * appearance class when told to, so this one gets the resolved appearance of
 * the Theme around it, and the direction a Theme set, which the portal's new
 * parent doesn't have. It has no box of its own (`st-PortalTheme`). Not
 * exported from the package.
 */
export function PortalTheme(props: {
  className?: string | undefined;
  children?: React.ReactNode;
}): React.ReactElement {
  const theme = useOptionalThemeContext();
  return (
    <Theme
      appearance={theme?.appearance ?? 'inherit'}
      dir={theme?.dir}
      hasBackground={false}
      className={classNames('st-PortalTheme', props.className)}
    >
      {props.children}
    </Theme>
  );
}
