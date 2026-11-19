import { useRender } from '@base-ui/react/use-render';
import type * as React from 'react';

import { classNames } from '../../helpers/class-names';
import { extractProps } from '../../props/extract-props';
import {
  textWrapPropDefs,
  type TextWrapProps,
  type TruncateProps,
} from '../../props/typography.props';

type EmOwnProps = TextWrapProps & TruncateProps;

export interface EmProps
  extends Omit<useRender.ComponentProps<'em'>, keyof EmOwnProps>, EmOwnProps {}

/** Emphasis: an `em` set in the `--em-*` font, italic serif by default. */
export function Em(props: EmProps): React.ReactElement {
  const { render, ref, truncate, ...rest } = props;
  return useRender({
    defaultTagName: 'em',
    render,
    ref,
    props: extractProps(rest, textWrapPropDefs, classNames('st-Em', truncate && 'st-truncate')),
  });
}
