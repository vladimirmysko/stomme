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

type StrongOwnProps = TextWrapProps & TruncateProps;

export interface StrongProps
  extends Omit<ElementProps<'strong'>, keyof StrongOwnProps>, StrongOwnProps {}

/** Strong importance: a `strong` set in the `--strong-*` font, bold by default. */
export function Strong(props: StrongProps): React.ReactElement {
  const { render, truncate, ...rest } = props;
  return renderElement(
    'strong',
    extractProps(rest, textWrapPropDefs, classNames('st-Strong', truncate && 'st-truncate')),
    render,
  );
}
