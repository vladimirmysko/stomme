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

type EmOwnProps = TextWrapProps & TruncateProps;

export interface EmProps extends Omit<ElementProps<'em'>, keyof EmOwnProps>, EmOwnProps {}

/** Emphasis: an `em` set in the `--em-*` font, italic serif by default. */
export function Em(props: EmProps): React.ReactElement {
  const { render, truncate, ...rest } = props;
  return renderElement(
    'em',
    extractProps(rest, textWrapPropDefs, classNames('st-Em', truncate && 'st-truncate')),
    render,
  );
}
