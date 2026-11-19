import { useRender } from '@base-ui/react/use-render';
import type * as React from 'react';

import { classNames } from '../../helpers/class-names';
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

export interface KbdProps
  extends Omit<useRender.ComponentProps<'kbd'>, keyof KbdOwnProps>, KbdOwnProps {}

/** A keyboard key or shortcut. Without `size` it scales with the surrounding text. */
export function Kbd(props: KbdProps): React.ReactElement {
  const { render, ref, variant = kbdDefaults.variant, ...rest } = props;
  return useRender({
    defaultTagName: 'kbd',
    render,
    ref,
    props: extractProps(rest, propDefs, classNames('st-Kbd', `st-variant-${variant}`)),
  });
}
