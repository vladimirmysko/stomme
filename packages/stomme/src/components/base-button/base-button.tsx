'use client';

import { Button as UIButton } from '@ui-sdk/react/button';
import type * as React from 'react';

import type { AccentColor } from '../../colors';
import { classNames } from '../../helpers/class-names';
import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import { mapResponsive, type Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { PropDef } from '../../props/prop-def';
import { Spinner } from '../spinner/spinner';
import type { ThemeRadius } from '../theme/theme.props';
import { VisuallyHidden } from '../visually-hidden/visually-hidden';
import { buttonSpinnerSizes, type ButtonSize, type ButtonVariant } from './base-button.props';

export type BaseButtonOwnProps = MarginProps & {
  /** An `HTMLElement`, since `render` may swap the `button` for another element. */
  ref?: React.Ref<HTMLElement> | undefined;
  /** The label, and any icons; not a function of state, since `loading` wraps it. */
  children?: React.ReactNode;
  /** `1` to `4`, responsive. */
  size?: Responsive<ButtonSize> | undefined;
  /** `solid` by default. */
  variant?: ButtonVariant | undefined;
  /** An accent colour for this button only. */
  color?: AccentColor | undefined;
  /** Darker text and fills, for more contrast with the background. */
  highContrast?: boolean | undefined;
  /** Corner radius for this button only; defaults to the Theme's. */
  radius?: ThemeRadius | undefined;
  /**
   * Replace the content with a spinner, keeping the button's size and
   * accessible name. A loading button is disabled but stays focusable, so
   * focus isn't lost when a click starts loading.
   */
  loading?: boolean | undefined;
};

export interface BaseButtonProps
  extends
    Omit<React.ComponentProps<typeof UIButton>, keyof BaseButtonOwnProps>,
    BaseButtonOwnProps {}

interface BaseButtonConfig {
  /** The button's own class, e.g. `st-Button`. */
  componentClassName: string;
  /** Its `size`, scoped to that class. */
  sizePropDefs: { size: PropDef<ButtonSize, false> };
  defaults: { size: ButtonSize; variant: ButtonVariant };
}

/**
 * ui-sdk's Button with the props and look of Radix Themes' BaseButton. ui-sdk
 * supplies the behaviour (keyboard, `disabled`, `focusableWhenDisabled`, links
 * and other elements through `render`) and the `data-disabled` attribute the
 * styles key off.
 */
export function BaseButton(props: BaseButtonProps & BaseButtonConfig): React.ReactElement {
  const {
    className,
    style,
    children,
    componentClassName,
    sizePropDefs,
    defaults,
    size = defaults.size,
    variant = defaults.variant,
    color,
    highContrast,
    radius,
    loading = false,
    disabled = loading,
    focusableWhenDisabled = loading,
    ...rest
  } = props;
  const own = extractProps(
    {
      ...rest,
      size,
      className: undefined,
      style: undefined,
      'data-accent-color': color,
      'data-radius': radius,
    },
    { ...sizePropDefs, ...marginPropDefs },
    classNames(
      'st-BaseButton',
      componentClassName,
      `st-variant-${variant}`,
      highContrast && 'st-high-contrast',
      loading && 'st-loading',
    ),
  );
  const { ref, ...buttonProps } = own;
  return (
    <UIButton
      {...buttonProps}
      // ui-sdk types it for a `button`; through `render` it may be another element.
      ref={ref as React.Ref<HTMLButtonElement> | undefined}
      className={mergeClassName(own.className, className)}
      style={mergeStyle(own.style, style)}
      disabled={disabled}
      focusableWhenDisabled={focusableWhenDisabled}
    >
      {loading ? (
        <>
          {/* Hidden but still laid out, so the button keeps its size. `display:
              contents` keeps the gap between children; some browsers drop such
              elements from the accessibility tree, so the name is restated
              visually hidden instead. */}
          <span className="st-BaseButtonContent" aria-hidden>
            {children}
          </span>
          <VisuallyHidden>{children}</VisuallyHidden>
          <span className="st-BaseButtonSpinner">
            <Spinner size={mapResponsive(size, (item) => buttonSpinnerSizes[item])} />
          </span>
        </>
      ) : (
        children
      )}
    </UIButton>
  );
}
