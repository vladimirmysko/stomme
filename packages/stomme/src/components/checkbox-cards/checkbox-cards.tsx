'use client';

import { CheckboxGroup as UICheckboxGroup } from '@ui-sdk/react/checkbox';
import * as React from 'react';

import type { AccentColor } from '../../colors';
import { classNames } from '../../helpers/class-names';
import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { gapPropDefs } from '../../props/gap.props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { PropsOf } from '../../props/prop-def';
import { BaseCheckbox, type BaseCheckboxProps } from '../base-checkbox/base-checkbox';
import { gridPropDefs } from '../grid/grid.props';
import {
  checkboxCardsDefaults,
  checkboxCardsRootPropDefs,
  type CheckboxCardsSize,
  type CheckboxCardsVariant,
} from './checkbox-cards.props';

/*
 * ui-sdk's CheckboxGroup laid out as a Grid of cards, with the parts, props
 * and look of Radix Themes' CheckboxCards. See docs/decisions/0019-checkbox.md.
 */

interface CheckboxCardsContextValue {
  size: Responsive<CheckboxCardsSize>;
  highContrast: boolean | undefined;
  name: string | undefined;
}

const CheckboxCardsContext = React.createContext<CheckboxCardsContextValue | null>(null);

// Root

const rootPropDefs = {
  ...checkboxCardsRootPropDefs,
  columns: gridPropDefs.columns,
  gap: gapPropDefs.gap,
  ...marginPropDefs,
};

type CheckboxCardsRootOwnProps = MarginProps &
  PropsOf<{ columns: typeof gridPropDefs.columns; gap: typeof gapPropDefs.gap }> & {
    /** `1` to `3`, responsive: cards 40px, 48px or 64px tall with one line of text. `2` by default. */
    size?: Responsive<CheckboxCardsSize> | undefined;
    /** `surface` (the default) or `classic`. */
    variant?: CheckboxCardsVariant | undefined;
    /** An accent colour for the checkboxes. */
    color?: AccentColor | undefined;
    /** A darker fill and check mark in the checkboxes, for more contrast. */
    highContrast?: boolean | undefined;
    /**
     * The `name` of every checkbox in a form: each ticked one submits its
     * `value` under it. Inside a `Field.Root`, the field's `name` wins.
     */
    name?: string | undefined;
  };

export interface CheckboxCardsRootProps
  extends
    Omit<React.ComponentProps<typeof UICheckboxGroup>, keyof CheckboxCardsRootOwnProps>,
    CheckboxCardsRootOwnProps {}

/**
 * A set of checkboxes presented as cards: ui-sdk's CheckboxGroup, a `div` with
 * `role="group"`, laid out as a Grid. `columns` (a track count or any
 * `grid-template-columns`) and `gap` are responsive; by default the cards are
 * at least 200px wide and `4` (16px) apart.
 */
export function CheckboxCardsRoot(props: CheckboxCardsRootProps): React.ReactElement {
  const {
    className,
    style,
    size = checkboxCardsDefaults.size,
    variant = checkboxCardsDefaults.variant,
    columns = checkboxCardsDefaults.columns,
    gap = checkboxCardsDefaults.gap,
    color,
    highContrast,
    name,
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
    classNames('st-Grid', 'st-CheckboxCardsRoot', `st-variant-${variant}`),
  );
  const context = React.useMemo(() => ({ size, highContrast, name }), [size, highContrast, name]);
  return (
    <CheckboxCardsContext.Provider value={context}>
      <UICheckboxGroup
        {...own}
        className={mergeClassName(own.className, className)}
        style={mergeStyle(own.style, style)}
      />
    </CheckboxCardsContext.Provider>
  );
}

// Item

type CheckboxCardsItemOwnProps = MarginProps & {
  /** Identifies the card: the group's value holds it while the card is ticked. */
  value: string;
  /** The card's content: its label, and anything else to show in it. */
  children?: React.ReactNode;
  /** Classes for the card, a `label`. */
  className?: string | undefined;
  /** Styles for the card. */
  style?: React.CSSProperties | undefined;
};

export interface CheckboxCardsItemProps
  extends
    Omit<
      BaseCheckboxProps,
      | keyof CheckboxCardsItemOwnProps
      | 'size'
      | 'variant'
      | 'color'
      | 'highContrast'
      | 'name'
      | 'checked'
      | 'defaultChecked'
      | 'onCheckedChange'
      | 'parent'
    >,
    CheckboxCardsItemOwnProps {}

/**
 * A card in a `CheckboxCards.Root`: a `label` holding its children and, at the
 * end, a checkbox. A press anywhere on the card ticks it. `ref`, `render` and
 * the checkbox props go to the checkbox; `className`, `style` and the margins
 * go to the card.
 */
export function CheckboxCardsItem(props: CheckboxCardsItemProps): React.ReactElement {
  const { children, className, style, m, mx, my, mt, mr, mb, ml, ...checkboxProps } = props;
  const context = React.useContext(CheckboxCardsContext);
  if (!context) throw new Error('CheckboxCards.Item must be inside a CheckboxCards.Root.');
  const labelId = React.useId();
  const card = extractProps(
    { m, mx, my, mt, mr, mb, ml, className, style },
    marginPropDefs,
    'st-BaseCard st-CheckboxCardsItem',
  );
  return (
    <label id={labelId} className={card.className} style={card.style}>
      {children}
      <BaseCheckbox
        // Named by its card even in a Field.Root, whose label names the group.
        aria-labelledby={labelId}
        {...checkboxProps}
        size={context.size}
        variant="surface"
        highContrast={context.highContrast}
        name={context.name}
        componentClassName="st-CheckboxCardsCheckbox"
      />
    </label>
  );
}
