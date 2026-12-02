'use client';

import { Dialog as BaseUIDialog } from '@base-ui/react/dialog';
import type * as React from 'react';

import { classNames } from '../../helpers/class-names';
import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import { typographyPartProps, type TypographyPartOwnProps } from '../../helpers/typography-part';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { sizePropDefs } from '../../props/layout.props';
import type { PropsOf } from '../../props/prop-def';
import { Theme, useOptionalThemeContext } from '../theme/theme';
import {
  baseDialogPopupPropDefs,
  dialogDefaults,
  type DialogAlign,
  type DialogSize,
} from './base-dialog.props';

/*
 * The parts AlertDialog and Dialog share, as in Radix Themes' BaseDialog.
 * Base UI's AlertDialog parts other than Root and Trigger are its Dialog
 * parts, so these work under either Root. Not exported from the package.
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
  /** The element to portal into; `document.body` by default. */
  container?: BaseUIDialog.Portal.Props['container'];
  /** Keep the popup in the DOM while closed, hidden. */
  keepMounted?: boolean | undefined;
};

export interface BaseDialogContentProps
  extends
    Omit<BaseUIDialog.Popup.Props, keyof BaseDialogContentOwnProps>,
    BaseDialogContentOwnProps {}

/**
 * Radix Themes' dialog content on Base UI's parts: a portal holding a Theme
 * (so the popup gets the tokens of the Theme it was rendered in), a backdrop,
 * and a scrolling viewport with the popup in it. Props other than the portal's
 * (`container`, `keepMounted`) and `align` go to the popup, `ref` and `render`
 * included.
 */
export function BaseDialogContent(
  props: BaseDialogContentProps & {
    name: BaseDialogName;
    /**
     * The Root's `modal`. Unless it is `true`, the page stays usable: no
     * backdrop, and presses outside the popup go through the viewport.
     */
    modal?: BaseUIDialog.Root.Props['modal'];
  },
): React.ReactElement {
  const {
    name,
    modal = true,
    size = dialogDefaults.size,
    align = dialogDefaults.align,
    container,
    keepMounted,
    className,
    style,
    ...rest
  } = props;
  const theme = useOptionalThemeContext();
  const own = extractProps(
    { ...rest, size, className: undefined, style: undefined },
    popupPropDefs,
    classNames('st-BaseDialogPopup', `st-${name}Popup`),
  );
  return (
    <BaseUIDialog.Portal container={container} keepMounted={keepMounted}>
      {/* The portal leaves the Theme's element behind; this one brings its
          tokens back. A nested Theme only sets the appearance class when told
          to, so it gets the resolved appearance of the Theme around it, and the
          direction a Theme set, which the portal's new parent doesn't have. */}
      <Theme
        appearance={theme?.appearance ?? 'inherit'}
        dir={theme?.dir}
        hasBackground={false}
        className="st-BaseDialogTheme"
      >
        {modal === true && (
          <BaseUIDialog.Backdrop className={`st-BaseDialogBackdrop st-${name}Backdrop`} />
        )}
        <BaseUIDialog.Viewport
          className={classNames(
            'st-BaseDialogViewport',
            `st-${name}Viewport`,
            modal !== true && 'st-non-modal',
          )}
        >
          <div
            className={classNames(
              'st-BaseDialogScrollPadding',
              `st-${name}ScrollPadding`,
              `st-align-${align}`,
            )}
          >
            <BaseUIDialog.Popup
              {...own}
              className={mergeClassName(own.className, className)}
              style={mergeStyle(own.style, style)}
            />
          </div>
        </BaseUIDialog.Viewport>
      </Theme>
    </BaseUIDialog.Portal>
  );
}

// Title and Description

export interface BaseDialogTitleProps
  extends Omit<BaseUIDialog.Title.Props, keyof TypographyPartOwnProps>, TypographyPartOwnProps {}

/**
 * The dialog's name, which Base UI links to it with `aria-labelledby`: an `h2`
 * with Heading's props, at size 5 with its leading trimmed above and a
 * `space-3` margin below.
 */
export function BaseDialogTitle(
  props: BaseDialogTitleProps & { name: BaseDialogName },
): React.ReactElement {
  const { name, size = '5', trim = 'start', mb = '3', ...rest } = props;
  return (
    <BaseUIDialog.Title
      {...typographyPartProps({ ...rest, size, trim, mb }, 'heading', `st-${name}Title`)}
    />
  );
}

export interface BaseDialogDescriptionProps
  extends
    Omit<BaseUIDialog.Description.Props, keyof TypographyPartOwnProps>,
    TypographyPartOwnProps {}

/**
 * What the dialog is about, which Base UI links to it with
 * `aria-describedby`: a `p` with Text's props, at size 3.
 */
export function BaseDialogDescription(
  props: BaseDialogDescriptionProps & { name: BaseDialogName },
): React.ReactElement {
  const { name, size = '3', ...rest } = props;
  return (
    <BaseUIDialog.Description
      {...typographyPartProps({ ...rest, size }, 'text', `st-${name}Description`)}
    />
  );
}
