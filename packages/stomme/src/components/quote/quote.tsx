import { useRender } from '@base-ui/react/use-render';
import type * as React from 'react';

import { classNames } from '../../helpers/class-names';
import { extractProps } from '../../props/extract-props';
import {
  textWrapPropDefs,
  type TextWrapProps,
  type TruncateProps,
} from '../../props/typography.props';

type QuoteOwnProps = TextWrapProps & TruncateProps;

export interface QuoteProps
  extends Omit<useRender.ComponentProps<'q'>, keyof QuoteOwnProps>, QuoteOwnProps {}

/** A short inline quotation: a `q`, with the browser's quotation marks, set in the `--quote-*` font. */
export function Quote(props: QuoteProps): React.ReactElement {
  const { render, ref, truncate, ...rest } = props;
  return useRender({
    defaultTagName: 'q',
    render,
    ref,
    props: extractProps(rest, textWrapPropDefs, classNames('st-Quote', truncate && 'st-truncate')),
  });
}
