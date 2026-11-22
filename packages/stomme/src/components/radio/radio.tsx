'use client';

import type * as React from 'react';

import { BaseRadio, type BaseRadioProps } from '../base-radio/base-radio';

export type RadioProps = BaseRadioProps;

/**
 * A radio button: Base UI's Radio with the props and look of Radix Themes'.
 * Unlike Radix's, which are native inputs tied together by `name`, it must be
 * inside a radio group that holds the value: a `RadioGroup.Root` (or Base
 * UI's `RadioGroup`), which takes `value`, `defaultValue`, `onValueChange`
 * and `name`. The radio is checked while the group's value is its `value`.
 *
 * `ref`, `render` and every other prop go to the root, a `span` with
 * `role="radio"`; Base UI renders a hidden `input` beside it for forms. Label
 * it by wrapping it in a `label` (a Text rendered as one lines it up with the
 * text) or with `aria-label`.
 */
export function Radio(props: RadioProps): React.ReactElement {
  return <BaseRadio {...props} componentClassName="st-Radio" />;
}
