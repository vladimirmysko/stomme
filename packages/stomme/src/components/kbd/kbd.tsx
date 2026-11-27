import { renderElement } from '@ui-sdk/react/primitive';
import type * as React from 'react';

import { classNames } from '../../helpers/class-names';
import type { ElementProps } from '../../helpers/element-props';
import { extractProps } from '../../props/extract-props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { PropsOf } from '../../props/prop-def';
import { kbdDefaults, kbdPropDefs, type KbdVariant } from './kbd.props';

const propDefs = { ...kbdPropDefs, ...marginPropDefs };

type KbdOwnProps = PropsOf<typeof kbdPropDefs> &
  MarginProps & {
    /** `classic` (a raised key, the default) or `soft` (a flat tint). */
    variant?: KbdVariant | undefined;
  };

export interface KbdProps extends Omit<ElementProps<'kbd'>, keyof KbdOwnProps>, KbdOwnProps {}

/** A keyboard key or shortcut. Without `size` it scales with the surrounding text. */
export function Kbd(props: KbdProps): React.ReactElement {
  const { render, variant = kbdDefaults.variant, ...rest } = props;
  return renderElement(
    'kbd',
    extractProps(rest, propDefs, classNames('st-Kbd', `st-variant-${variant}`)),
    render,
  );
}
