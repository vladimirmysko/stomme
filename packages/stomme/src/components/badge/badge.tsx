import { renderElement } from '@ui-sdk/react/primitive';
import type * as React from 'react';

import type { AccentColor } from '../../colors';
import { classNames } from '../../helpers/class-names';
import type { ElementProps } from '../../helpers/element-props';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { ThemeRadius } from '../theme/theme.props';
import { badgeDefaults, badgePropDefs, type BadgeSize, type BadgeVariant } from './badge.props';

const propDefs = { ...badgePropDefs, ...marginPropDefs };

type BadgeOwnProps = MarginProps & {
  /** `1` to `3`, responsive. `1` by default. */
  size?: Responsive<BadgeSize> | undefined;
  /** `soft` (a tint, the default), `solid`, `surface` (a tint with a border) or `outline`. */
  variant?: BadgeVariant | undefined;
  /** An accent colour for this badge only. */
  color?: AccentColor | undefined;
  /** Darker text and fills, for more contrast with the background. */
  highContrast?: boolean | undefined;
  /** Corner radius for this badge only; defaults to the Theme's. */
  radius?: ThemeRadius | undefined;
};

export interface BadgeProps
  extends Omit<ElementProps<'span'>, keyof BadgeOwnProps>, BadgeOwnProps {}

/** A short label for a status, a category or a count. */
export function Badge(props: BadgeProps): React.ReactElement {
  const {
    render,
    size = badgeDefaults.size,
    variant = badgeDefaults.variant,
    color,
    highContrast,
    radius,
    ...rest
  } = props;
  return renderElement(
    'span',
    extractProps(
      { ...rest, size, 'data-accent-color': color, 'data-radius': radius },
      propDefs,
      classNames('st-Badge', `st-variant-${variant}`, highContrast && 'st-high-contrast'),
    ),
    render,
  );
}
