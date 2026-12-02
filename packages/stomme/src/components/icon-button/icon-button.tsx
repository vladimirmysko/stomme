'use client';

import type * as React from 'react';

import { BaseButton, type BaseButtonProps } from '../base-button/base-button';
import { iconButtonDefaults, iconButtonPropDefs } from './icon-button.props';

export type IconButtonProps = BaseButtonProps;

/**
 * A square button holding a single icon, with Button's variants. It has no
 * visible label, so give it one for screen readers: `aria-label`,
 * `aria-labelledby`, or an icon with an `aria-label`. Built on Base UI's
 * Button, like Button.
 */
export function IconButton(props: IconButtonProps): React.ReactElement {
  return (
    <BaseButton
      {...props}
      componentClassName="st-IconButton"
      sizePropDefs={iconButtonPropDefs}
      defaults={iconButtonDefaults}
    />
  );
}
