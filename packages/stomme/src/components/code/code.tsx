import { useRender } from '@base-ui/react/use-render';
import type * as React from 'react';

import { classNames } from '../../helpers/class-names';
import { extractProps } from '../../props/extract-props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { PropsOf } from '../../props/prop-def';
import {
  textWrapPropDefs,
  weightPropDefs,
  type TextColorProps,
  type TextWrapProps,
  type TruncateProps,
  type WeightProps,
} from '../../props/typography.props';
import { codeDefaults, codePropDefs, type CodeVariant } from './code.props';

const propDefs = { ...codePropDefs, ...weightPropDefs, ...textWrapPropDefs, ...marginPropDefs };

type CodeOwnProps = PropsOf<typeof codePropDefs> &
  WeightProps &
  TextWrapProps &
  MarginProps &
  TruncateProps &
  TextColorProps & {
    /** `soft` by default. `ghost` drops the background and inherits the text colour. */
    variant?: CodeVariant | undefined;
  };

export interface CodeProps
  extends Omit<useRender.ComponentProps<'code'>, keyof CodeOwnProps>, CodeOwnProps {}

/** Inline code, tinted with the accent colour. */
export function Code(props: CodeProps): React.ReactElement {
  const {
    render,
    ref,
    color,
    highContrast,
    truncate,
    variant = codeDefaults.variant,
    ...rest
  } = props;
  return useRender({
    defaultTagName: 'code',
    render,
    ref,
    props: extractProps(
      // An empty attribute keeps the Theme's accent; ghost code without a
      // colour has none and takes the colour of the text around it.
      { ...rest, 'data-accent-color': variant === 'ghost' ? color : (color ?? '') },
      propDefs,
      classNames(
        'st-Code',
        `st-variant-${variant}`,
        highContrast && 'st-high-contrast',
        truncate && 'st-truncate',
      ),
    ),
  });
}
