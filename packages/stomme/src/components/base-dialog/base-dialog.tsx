'use client';

import type {
  AlertDialogBackdrop,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from '@ui-sdk/react/alert-dialog';
import type * as React from 'react';

import { classNames } from '../../helpers/class-names';
import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import { typographyPartProps, type TypographyPartOwnProps } from '../../helpers/typography-part';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { sizePropDefs } from '../../props/layout.props';
import type { PropsOf } from '../../props/prop-def';
import {
  baseDialogPopupPropDefs,
  dialogDefaults,
  type DialogAlign,
  type DialogSize,
} from './base-dialog.props';

/*
 * The parts AlertDialog shares with the Dialog to come, as in Radix Themes'
 * BaseDialog. ui-sdk gives each its own parts with the same props, so these
 * take the parts to render; the types are AlertDialog's. Not exported from
 * the package. See docs/decisions/0013-alert-dialog.md.
 */

/** Which dialog a part belongs to; it adds `st-<name>Popup` and so on beside the shared classes. */
export type BaseDialogName = 'AlertDialog' | 'Dialog';

// Content

const popupPropDefs = { ...baseDialogPopupPropDefs, ...sizePropDefs };

type BaseDialogContentOwnProps = PropsOf<typeof sizePropDefs> & {
  /** `1` to `4`, responsive: padding and corner radius. `3` by default. */
  size?: Responsive<DialogSize> | undefined;
  /** Centre the popup in the viewport (`center`, the default) or put it near the top (`start`). */
  align?: DialogAlign | undefined;
};

export interface BaseDialogContentProps
  extends
    Omit<React.ComponentProps<typeof AlertDialogContent>, keyof BaseDialogContentOwnProps>,
    BaseDialogContentOwnProps {}

interface BaseDialogContentParts {
  Backdrop: typeof AlertDialogBackdrop;
  Content: typeof AlertDialogContent;
}

/**
 * Radix Themes' dialog content on ui-sdk's parts: a backdrop, and the popup,
 * which ui-sdk shows in the top layer where it is rendered, so it keeps the
 * tokens of the Theme around it. Every prop but `align` goes to the popup,
 * `ref`, `render`, `container` and `keepMounted` included.
 */
export function BaseDialogContent(
  props: BaseDialogContentProps & { name: BaseDialogName; parts: BaseDialogContentParts },
): React.ReactElement {
  const {
    name,
    parts,
    size = dialogDefaults.size,
    align = dialogDefaults.align,
    className,
    style,
    ...rest
  } = props;
  const own = extractProps(
    { ...rest, size, className: undefined, style: undefined },
    popupPropDefs,
    classNames('st-BaseDialogPopup', `st-${name}Popup`, `st-align-${align}`),
  );
  return (
    <>
      <parts.Backdrop className={`st-BaseDialogBackdrop st-${name}Backdrop`} />
      <parts.Content
        {...own}
        className={mergeClassName(own.className, className)}
        style={mergeStyle(own.style, style)}
      />
    </>
  );
}

// Title and Description

export interface BaseDialogTitleProps
  extends
    Omit<React.ComponentProps<typeof AlertDialogTitle>, keyof TypographyPartOwnProps>,
    TypographyPartOwnProps {}

/**
 * The dialog's name, which ui-sdk links to it with `aria-labelledby`: an `h2`
 * with Heading's props, at size 5 with its leading trimmed above and a
 * `space-3` margin below.
 */
export function BaseDialogTitle(
  props: BaseDialogTitleProps & { name: BaseDialogName; Title: typeof AlertDialogTitle },
): React.ReactElement {
  const { name, Title, size = '5', trim = 'start', mb = '3', ...rest } = props;
  return (
    <Title {...typographyPartProps({ ...rest, size, trim, mb }, 'heading', `st-${name}Title`)} />
  );
}

export interface BaseDialogDescriptionProps
  extends
    Omit<React.ComponentProps<typeof AlertDialogDescription>, keyof TypographyPartOwnProps>,
    TypographyPartOwnProps {}

/**
 * What the dialog is about, which ui-sdk links to it with
 * `aria-describedby`: a `p` with Text's props, at size 3.
 */
export function BaseDialogDescription(
  props: BaseDialogDescriptionProps & {
    name: BaseDialogName;
    Description: typeof AlertDialogDescription;
  },
): React.ReactElement {
  const { name, Description, size = '3', ...rest } = props;
  return (
    <Description {...typographyPartProps({ ...rest, size }, 'text', `st-${name}Description`)} />
  );
}
