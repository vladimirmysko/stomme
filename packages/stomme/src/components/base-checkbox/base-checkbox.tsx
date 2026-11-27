'use client';

import { Checkbox as UICheckbox, CheckboxIndicator } from '@ui-sdk/react/checkbox';
import type * as React from 'react';

import type { AccentColor } from '../../colors';
import { classNames } from '../../helpers/class-names';
import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import {
  baseCheckboxPropDefs,
  checkboxDefaults,
  type CheckboxSize,
  type CheckboxVariant,
} from './base-checkbox.props';

const propDefs = { ...baseCheckboxPropDefs, ...marginPropDefs };

export type BaseCheckboxOwnProps = MarginProps & {
  /** An `HTMLElement`, since `render` may swap the `button` for another element. */
  ref?: React.Ref<HTMLElement> | undefined;
  /** `1` to `3`, responsive: a 14px, 16px or 20px box. `2` by default. */
  size?: Responsive<CheckboxSize> | undefined;
  /** `surface` by default. */
  variant?: CheckboxVariant | undefined;
  /** An accent colour for this checkbox only. */
  color?: AccentColor | undefined;
  /** A darker fill and check mark, for more contrast with the background. */
  highContrast?: boolean | undefined;
};

export interface BaseCheckboxProps
  extends
    Omit<React.ComponentProps<typeof UICheckbox>, keyof BaseCheckboxOwnProps | 'children'>,
    BaseCheckboxOwnProps {}

/**
 * ui-sdk's Checkbox with the look of Radix Themes' BaseCheckbox: the box is
 * the root's `::before`, the check mark (or a dash when indeterminate) is the
 * indicator. ui-sdk supplies the behaviour, the hidden `input` beside the
 * root and the state attributes (`data-checked`, `data-disabled`, …).
 */
export function BaseCheckbox(
  props: BaseCheckboxProps & {
    /** The checkbox's own class, e.g. `st-Checkbox`. */
    componentClassName: string;
  },
): React.ReactElement {
  const {
    className,
    style,
    componentClassName,
    size = checkboxDefaults.size,
    variant = checkboxDefaults.variant,
    color,
    highContrast,
    ...rest
  } = props;
  const own = extractProps(
    { ...rest, size, className: undefined, style: undefined, 'data-accent-color': color },
    propDefs,
    classNames(
      'st-BaseCheckbox',
      componentClassName,
      `st-variant-${variant}`,
      highContrast && 'st-high-contrast',
    ),
  );
  const { ref, ...checkboxProps } = own;
  return (
    <UICheckbox
      {...checkboxProps}
      // ui-sdk types it for a `button`; through `render` it may be another element.
      ref={ref as React.Ref<HTMLButtonElement> | undefined}
      className={mergeClassName(own.className, className)}
      style={mergeStyle(own.style, style)}
    >
      <CheckboxIndicator className="st-BaseCheckboxIndicator">
        {(state) => (state.indeterminate ? <ThickDividerHorizontalIcon /> : <ThickCheckIcon />)}
      </CheckboxIndicator>
    </UICheckbox>
  );
}

/*
 * Radix Themes' own 9 by 9 marks, bolder than Radix Icons' `check` and
 * `divider-horizontal`, which are drawn for 15px. Not part of `stomme/icons`.
 */

function ThickCheckIcon(): React.ReactElement {
  return (
    <svg viewBox="0 0 9 9" fill="currentColor" aria-hidden="true" focusable="false">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M8.53547 0.62293C8.88226 0.849446 8.97976 1.3142 8.75325 1.66099L4.5083 8.1599C4.38833 8.34356 4.19397 8.4655 3.9764 8.49358C3.75883 8.52167 3.53987 8.45309 3.3772 8.30591L0.616113 5.80777C0.308959 5.52987 0.285246 5.05559 0.563148 4.74844C0.84105 4.44128 1.31533 4.41757 1.62249 4.69547L3.73256 6.60459L7.49741 0.840706C7.72393 0.493916 8.18868 0.396414 8.53547 0.62293Z"
      />
    </svg>
  );
}

function ThickDividerHorizontalIcon(): React.ReactElement {
  return (
    <svg viewBox="0 0 9 9" fill="currentColor" aria-hidden="true" focusable="false">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0.75 4.5C0.75 4.08579 1.08579 3.75 1.5 3.75H7.5C7.91421 3.75 8.25 4.08579 8.25 4.5C8.25 4.91421 7.91421 5.25 7.5 5.25H1.5C1.08579 5.25 0.75 4.91421 0.75 4.5Z"
      />
    </svg>
  );
}
