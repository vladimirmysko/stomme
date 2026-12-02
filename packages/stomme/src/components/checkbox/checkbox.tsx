'use client';

import type * as React from 'react';

import { BaseCheckbox, type BaseCheckboxProps } from '../base-checkbox/base-checkbox';

export type CheckboxProps = BaseCheckboxProps;

/**
 * A checkbox: Base UI's Checkbox with the props and look of Radix Themes'.
 * `ref`, `render` and every other prop go to the root, a `span` with
 * `role="checkbox"`; Base UI renders a hidden `input` beside it for forms.
 * Label it by wrapping it in a `label` (a Text rendered as one lines it up
 * with the text), with `aria-label`, or with a `Field.Label`.
 */
export function Checkbox(props: CheckboxProps): React.ReactElement {
  return <BaseCheckbox {...props} componentClassName="st-Checkbox" />;
}
