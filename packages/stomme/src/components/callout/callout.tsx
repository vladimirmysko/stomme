import { renderElement } from '@ui-sdk/react/primitive';
import type * as React from 'react';

import type { AccentColor } from '../../colors';
import { classNames } from '../../helpers/class-names';
import type { ElementProps } from '../../helpers/element-props';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import { Text, type TextProps } from '../text/text';
import {
  calloutDefaults,
  calloutRootPropDefs,
  type CalloutSize,
  type CalloutVariant,
} from './callout.props';

/*
 * No part has state or 'use client': `renderElement` runs no hooks,
 * so Callout is a server component, like Badge. Radix passes the root's size
 * to Callout.Text through React context; here the size utility sets custom
 * properties that Callout.Text reads. See docs/decisions/0018-callout.md.
 */

// Root

const rootPropDefs = { ...calloutRootPropDefs, ...marginPropDefs };

type CalloutRootOwnProps = MarginProps & {
  /** `1` to `3`, responsive. `2` by default. Sets the spacing and the size of Callout.Text. */
  size?: Responsive<CalloutSize> | undefined;
  /** `soft` (a tint, the default), `surface` (a lighter tint with a border) or `outline`. */
  variant?: CalloutVariant | undefined;
  /** An accent colour for this callout only. */
  color?: AccentColor | undefined;
  /** Darker text, for more contrast with the background. */
  highContrast?: boolean | undefined;
};

export interface CalloutRootProps
  extends Omit<ElementProps<'div'>, keyof CalloutRootOwnProps>, CalloutRootOwnProps {}

/** A short message that stands out from the content around it: a `div`. */
export function CalloutRoot(props: CalloutRootProps): React.ReactElement {
  const {
    render,
    size = calloutDefaults.size,
    variant = calloutDefaults.variant,
    color,
    highContrast,
    ...rest
  } = props;
  return renderElement(
    'div',
    extractProps(
      { ...rest, size, 'data-accent-color': color },
      rootPropDefs,
      classNames('st-CalloutRoot', `st-variant-${variant}`, highContrast && 'st-high-contrast'),
    ),
    render,
  );
}

// Icon

export type CalloutIconProps = ElementProps<'div'>;

/** A `div` for the icon, in a column of its own and centred on the first line of text. */
export function CalloutIcon(props: CalloutIconProps): React.ReactElement {
  const { render, className, ...rest } = props;
  return renderElement(
    'div',
    { ...rest, className: classNames('st-CalloutIcon', className) },
    render,
  );
}

// Text

export type CalloutTextProps = TextProps;

/**
 * The message: a Text rendered as a `p`, sized by the root (`2`, or `3` in a
 * size 3 callout). Takes every Text prop; its own `size` wins.
 */
export function CalloutText(props: CalloutTextProps): React.ReactElement {
  const { render = <p />, className, ...rest } = props;
  return <Text {...rest} render={render} className={classNames('st-CalloutText', className)} />;
}
