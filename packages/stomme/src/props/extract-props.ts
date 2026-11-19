import type * as React from 'react';

import { classNames } from '../helpers/class-names';
import { breakpoints, type Breakpoint } from './breakpoints';
import { utilityClass, utilityProperty, type PropDefs } from './prop-def';

interface StyleableProps {
  className?: string | undefined;
  style?: React.CSSProperties | undefined;
}

/**
 * Turns the props described by `defs` into utility classes and inline custom
 * properties, and returns the remaining props with `componentClassName` (the
 * component's own classes), the utility classes and the user's `className`
 * joined in that order. The user's
 * `style` is applied over the generated custom properties.
 *
 * Has no hooks, so it runs in server components.
 */
export function extractProps<Props extends StyleableProps, Defs extends PropDefs>(
  props: Props,
  defs: Defs,
  componentClassName: string | undefined,
): Omit<Props, keyof Defs> {
  const rest: Record<string, unknown> = {};
  const classes: (string | undefined)[] = [componentClassName];
  let style: Record<string, string> | undefined;

  for (const [key, value] of Object.entries(props)) {
    if (!Object.hasOwn(defs, key)) rest[key] = value;
  }

  // Classes follow the order of the definitions, not of the props, so the same
  // props always give the same class string.
  for (const [key, def] of Object.entries(defs)) {
    for (const [breakpoint, item] of responsiveEntries((props as Record<string, unknown>)[key])) {
      if (def.values.includes(item)) {
        classes.push(utilityClass(def, breakpoint, item));
      } else if (def.arbitrary) {
        classes.push(utilityClass(def, breakpoint));
        style ??= {};
        style[utilityProperty(def, breakpoint)] = def.parse ? def.parse(item) : item;
      }
      // Anything else is a value the types already reject; it is dropped.
    }
  }

  rest.className = classNames(...classes, props.className);
  rest.style = style ? { ...style, ...props.style } : props.style;
  return rest as Omit<Props, keyof Defs>;
}

/** The non-empty string values of a responsive prop, in breakpoint order. */
function responsiveEntries(value: unknown): [Breakpoint, string][] {
  if (typeof value === 'string') {
    return value === '' ? [] : [['initial', value]];
  }
  if (typeof value !== 'object' || value === null) {
    return [];
  }
  const result: [Breakpoint, string][] = [];
  for (const breakpoint of breakpoints) {
    const item = (value as Partial<Record<Breakpoint, unknown>>)[breakpoint];
    if (typeof item === 'string' && item !== '') {
      result.push([breakpoint, item]);
    }
  }
  return result;
}
