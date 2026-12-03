'use client';

import { Checkbox as BaseUICheckbox } from '@base-ui/react/checkbox';
import type * as React from 'react';

import type { AccentColor } from '../../colors';
import { classNames } from '../../helpers/class-names';
import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import { ThickCheckIcon, ThickDividerHorizontalIcon } from '../../helpers/thick-icons';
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
  /** As in Base UI: an `HTMLElement`, since `render` may swap the `span` for another element. */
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
    Omit<BaseUICheckbox.Root.Props, keyof BaseCheckboxOwnProps | 'children'>,
    BaseCheckboxOwnProps {}

/**
 * Base UI's Checkbox with the look of Radix Themes' BaseCheckbox: the box is
 * the root's `::before`, the check mark (or a dash when indeterminate) is the
 * indicator. Base UI supplies the behaviour, the hidden `input` beside the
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
  return (
    <BaseUICheckbox.Root
      {...own}
      className={mergeClassName(own.className, className)}
      style={mergeStyle(own.style, style)}
    >
      <BaseUICheckbox.Indicator
        className="st-BaseCheckboxIndicator"
        render={(indicatorProps, state) => (
          <span {...indicatorProps}>
            {state.indeterminate ? <ThickDividerHorizontalIcon /> : <ThickCheckIcon />}
          </span>
        )}
      />
    </BaseUICheckbox.Root>
  );
}
