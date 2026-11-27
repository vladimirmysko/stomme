import { renderElement } from '@ui-sdk/react/primitive';
import type * as React from 'react';

import { classNames } from '../../helpers/class-names';
import type { ElementProps } from '../../helpers/element-props';
import { extractProps } from '../../props/extract-props';
import {
  textWrapPropDefs,
  type TextWrapProps,
  type TruncateProps,
} from '../../props/typography.props';

type QuoteOwnProps = TextWrapProps & TruncateProps;

export interface QuoteProps extends Omit<ElementProps<'q'>, keyof QuoteOwnProps>, QuoteOwnProps {}

/** A short inline quotation: a `q`, with the browser's quotation marks, set in the `--quote-*` font. */
export function Quote(props: QuoteProps): React.ReactElement {
  const { render, truncate, ...rest } = props;
  return renderElement(
    'q',
    extractProps(rest, textWrapPropDefs, classNames('st-Quote', truncate && 'st-truncate')),
    render,
  );
}
