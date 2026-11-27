'use client';

import { Radio as UIRadio, RadioGroup as UIRadioGroup } from '@ui-sdk/react/radio';
import * as React from 'react';

import type { AccentColor } from '../../colors';
import { classNames } from '../../helpers/class-names';
import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { gapPropDefs } from '../../props/gap.props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { PropsOf } from '../../props/prop-def';
import { gridPropDefs } from '../grid/grid.props';
import {
  radioCardsDefaults,
  radioCardsRootPropDefs,
  type RadioCardsSize,
  type RadioCardsVariant,
} from './radio-cards.props';

/*
 * ui-sdk's RadioGroup laid out as a Grid of cards, with the parts, props and
 * look of Radix Themes' RadioCards. Each card is the radio itself: no circle,
 * an outline when checked. See docs/decisions/0020-radio.md.
 */

/** Only there to catch an item outside a root; the look is all CSS. */
const RadioCardsContext = React.createContext(false);

// Root

const rootPropDefs = {
  ...radioCardsRootPropDefs,
  columns: gridPropDefs.columns,
  gap: gapPropDefs.gap,
  ...marginPropDefs,
};

type RadioCardsRootOwnProps = MarginProps &
  PropsOf<{ columns: typeof gridPropDefs.columns; gap: typeof gapPropDefs.gap }> & {
    /** `1` to `3`, responsive: cards 40px, 48px or 64px tall with one line of text. `2` by default. */
    size?: Responsive<RadioCardsSize> | undefined;
    /** `surface` (the default) or `classic`. */
    variant?: RadioCardsVariant | undefined;
    /** An accent colour for the checked card's outline. */
    color?: AccentColor | undefined;
    /** A darker outline on the checked card, for more contrast. */
    highContrast?: boolean | undefined;
  };

export interface RadioCardsRootProps<Value extends string = string>
  extends
    Omit<React.ComponentProps<typeof UIRadioGroup<Value>>, keyof RadioCardsRootOwnProps>,
    RadioCardsRootOwnProps {}

/**
 * A set of radios presented as cards: ui-sdk's RadioGroup, a `div` with
 * `role="radiogroup"`, laid out as a Grid. `columns` (a track count or any
 * `grid-template-columns`) and `gap` are responsive; by default the cards are
 * at least 160px wide and `4` (16px) apart.
 */
export function RadioCardsRoot<Value extends string = string>(
  props: RadioCardsRootProps<Value>,
): React.ReactElement {
  const {
    className,
    style,
    size = radioCardsDefaults.size,
    variant = radioCardsDefaults.variant,
    columns = radioCardsDefaults.columns,
    gap = radioCardsDefaults.gap,
    color,
    highContrast,
    ...rest
  } = props;
  const own = extractProps(
    {
      ...rest,
      size,
      columns,
      gap,
      className: undefined,
      style: undefined,
      'data-accent-color': color,
    },
    rootPropDefs,
    classNames(
      'st-Grid',
      'st-RadioCardsRoot',
      `st-variant-${variant}`,
      highContrast && 'st-high-contrast',
    ),
  );
  return (
    <RadioCardsContext.Provider value={true}>
      <UIRadioGroup<Value>
        {...own}
        className={mergeClassName(own.className, className)}
        style={mergeStyle(own.style, style)}
      />
    </RadioCardsContext.Provider>
  );
}

// Item

type RadioCardsItemOwnProps = MarginProps & {
  /** An `HTMLElement`, since `render` may swap the `button` for another element. */
  ref?: React.Ref<HTMLElement> | undefined;
  /** Identifies the card: the group's value while the card is checked. */
  value: string;
};

export interface RadioCardsItemProps
  extends
    Omit<React.ComponentProps<typeof UIRadio>, keyof RadioCardsItemOwnProps>,
    RadioCardsItemOwnProps {}

/**
 * A card in a `RadioCards.Root`, and the radio itself: ui-sdk's Radio, a
 * `button` with `role="radio"` holding the children, outlined while checked.
 * Every prop goes to it.
 */
export function RadioCardsItem(props: RadioCardsItemProps): React.ReactElement {
  const { className, style, ...rest } = props;
  if (!React.useContext(RadioCardsContext)) {
    throw new Error('RadioCards.Item must be inside a RadioCards.Root.');
  }
  const own = extractProps(
    { ...rest, className: undefined, style: undefined },
    marginPropDefs,
    'st-BaseCard st-RadioCardsItem',
  );
  const { ref, ...radioProps } = own;
  return (
    <UIRadio
      {...radioProps}
      // ui-sdk types it for a `button`; through `render` it may be another element.
      ref={ref as React.Ref<HTMLButtonElement> | undefined}
      className={mergeClassName(own.className, className)}
      style={mergeStyle(own.style, style)}
    />
  );
}
