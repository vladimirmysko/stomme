import { useRender } from '@base-ui/react/use-render';
import type * as React from 'react';

import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import { cardDefaults, cardPropDefs, type CardSize, type CardVariant } from './card.props';

const propDefs = { ...cardPropDefs, ...marginPropDefs };

type CardOwnProps = MarginProps & {
  /** `1` to `5`, responsive: the padding (12px to 48px) and the corner radius. `1` by default. */
  size?: Responsive<CardSize> | undefined;
  /**
   * `surface` (a panel with a border, the default), `classic` (a panel with a
   * shadow), `soft` (a grey tint, no border) or `ghost` (no background or
   * border, pulled out by its padding so its content lines up with the content
   * around it).
   */
  variant?: CardVariant | undefined;
};

export interface CardProps
  extends Omit<useRender.ComponentProps<'div'>, keyof CardOwnProps>, CardOwnProps {}

/**
 * A container that groups related content: a `div`. Render a link, button or
 * label with `render` (`<Card render={<a href="…" />}>`) and it reacts to hover
 * and press; as a Base UI trigger, it stays highlighted while its popup is
 * open. An `Inset` inside bleeds into its padding.
 */
export function Card(props: CardProps): React.ReactElement {
  const { render, ref, size = cardDefaults.size, variant = cardDefaults.variant, ...rest } = props;
  // No 'use client': on the server `useRender` runs no hooks, so Card is a
  // server component.
  return useRender({
    defaultTagName: 'div',
    render,
    ref,
    props: extractProps({ ...rest, size }, propDefs, `st-BaseCard st-Card st-variant-${variant}`),
  });
}
