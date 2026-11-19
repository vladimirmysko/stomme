'use client';

import type * as React from 'react';

import { BaseButton, type BaseButtonProps } from '../base-button/base-button';
import { buttonDefaults, buttonPropDefs } from './button.props';

export type ButtonProps = BaseButtonProps;

/**
 * A button with a label, and optionally icons beside it. Built on Base UI's
 * Button: it renders a `button` with `type="button"`. Pass `type="submit"` to
 * submit a form, and `render={<div />}` with `nativeButton={false}` for another
 * element.
 */
export function Button(props: ButtonProps): React.ReactElement {
  return (
    <BaseButton
      {...props}
      componentClassName="st-Button"
      sizePropDefs={buttonPropDefs}
      defaults={buttonDefaults}
    />
  );
}
