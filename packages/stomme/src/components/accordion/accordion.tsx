'use client';

import { Accordion as BaseUIAccordion } from '@base-ui/react/accordion';
import type * as React from 'react';

import { classNames } from '../../helpers/class-names';
import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import { ChevronDownIcon } from '../../icons/chevron-down';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { ThemeRadius } from '../theme/theme.props';
import {
  accordionDefaults,
  accordionRootPropDefs,
  type AccordionSize,
  type AccordionTrim,
  type AccordionVariant,
} from './accordion.props';

/*
 * Base UI's Accordion with a look in Radix Themes' manner: rows like Table's,
 * each ruled below, in a frame for the surface variant. Radix Themes has no
 * Accordion, so the parts are Base UI's, with Radix's name for the panel:
 * Content. Item and Header are Base UI's, with a class; Trigger adds the
 * chevron, and Content an inner box for the padding, so the panel's height
 * animates to zero.
 */

// Root

const rootPropDefs = { ...accordionRootPropDefs, ...marginPropDefs };

type AccordionRootOwnProps = MarginProps & {
  /** `1` to `3`, responsive: type size and padding. `2` by default. */
  size?: Responsive<AccordionSize> | undefined;
  /**
   * Drop the inline padding at the start (`start`), the end (`end`) or `both`
   * sides of the triggers and content, responsive, so the labels and chevrons
   * line up with what is around the accordion. `normal` keeps it.
   */
  trim?: Responsive<AccordionTrim> | undefined;
  /** `ghost` (the default) has rules between items only; `surface` adds a panel and a frame. */
  variant?: AccordionVariant | undefined;
  /** Corner radius of the surface variant's frame; defaults to the Theme's. */
  radius?: ThemeRadius | undefined;
};

export interface AccordionRootProps<Value = string>
  extends
    Omit<
      BaseUIAccordion.Root.Props<Value>,
      keyof AccordionRootOwnProps | 'orientation' | 'loopFocus'
    >,
    AccordionRootOwnProps {}

/**
 * A stack of collapsible items: Base UI's Accordion.Root, a `div`. `value`
 * (or `defaultValue`) lists the open items' `value`s; one item is open at a
 * time unless `multiple` is set. `disabled` disables every item;
 * `hiddenUntilFound` lets the browser's find in page open a closed item.
 * Other props, `ref` and `render` go to the `div`.
 */
export function AccordionRoot<Value = string>(
  props: AccordionRootProps<Value>,
): React.ReactElement {
  const {
    className,
    style,
    size = accordionDefaults.size,
    variant = accordionDefaults.variant,
    radius,
    ...rest
  } = props;
  const own = extractProps(
    { ...rest, size, className: undefined, style: undefined, 'data-radius': radius },
    rootPropDefs,
    classNames('st-AccordionRoot', `st-variant-${variant}`),
  );
  return (
    <BaseUIAccordion.Root<Value>
      {...own}
      className={mergeClassName(own.className, className)}
      style={mergeStyle(own.style, style)}
    />
  );
}

// Item and Header

export type AccordionItemProps = BaseUIAccordion.Item.Props;

/**
 * Base UI's Accordion.Item: a `div` holding a Header and a Content. `value`
 * identifies it in the root's `value`; without one it gets its own. Takes
 * `disabled` and `onOpenChange`.
 */
export function AccordionItem(props: AccordionItemProps): React.ReactElement {
  const { className, ...rest } = props;
  return (
    <BaseUIAccordion.Item {...rest} className={mergeClassName('st-AccordionItem', className)} />
  );
}

export type AccordionHeaderProps = BaseUIAccordion.Header.Props;

/**
 * Base UI's Accordion.Header: the `h3` around the trigger. Another level
 * goes through `render`: `<Accordion.Header render={<h2 />}>`.
 */
export function AccordionHeader(props: AccordionHeaderProps): React.ReactElement {
  const { className, ...rest } = props;
  return (
    <BaseUIAccordion.Header {...rest} className={mergeClassName('st-AccordionHeader', className)} />
  );
}

// Trigger

export type AccordionTriggerProps = BaseUIAccordion.Trigger.Props;

/**
 * Base UI's Accordion.Trigger: the `button` that opens and closes its item,
 * the full width of the item, with a chevron at its end that turns while the
 * item is open. Its children are the label. Goes inside an `Accordion.Header`.
 */
export function AccordionTrigger(props: AccordionTriggerProps): React.ReactElement {
  const { className, children, ...rest } = props;
  return (
    <BaseUIAccordion.Trigger {...rest} className={mergeClassName('st-AccordionTrigger', className)}>
      <span className="st-AccordionTriggerLabel">{children}</span>
      <ChevronDownIcon className="st-AccordionChevron" />
    </BaseUIAccordion.Trigger>
  );
}

// Content

export type AccordionContentProps = BaseUIAccordion.Panel.Props;

/**
 * Base UI's Accordion.Panel: the item's content, a `div` that opens to its
 * content's height and closes to none. Takes `keepMounted` and
 * `hiddenUntilFound`. Props, `ref` and `render` go to the panel; the children
 * go in a box inside it, which holds the padding.
 */
export function AccordionContent(props: AccordionContentProps): React.ReactElement {
  const { className, children, ...rest } = props;
  return (
    <BaseUIAccordion.Panel {...rest} className={mergeClassName('st-AccordionContent', className)}>
      <div className="st-AccordionContentInner">{children}</div>
    </BaseUIAccordion.Panel>
  );
}
