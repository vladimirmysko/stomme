'use client';

import {
  AlertDialog as UIAlertDialog,
  AlertDialogBackdrop as UIAlertDialogBackdrop,
  AlertDialogClose as UIAlertDialogClose,
  AlertDialogContent as UIAlertDialogContent,
  AlertDialogDescription as UIAlertDialogDescription,
  AlertDialogTitle as UIAlertDialogTitle,
  AlertDialogTrigger as UIAlertDialogTrigger,
  createAlertDialogController as createUIAlertDialogController,
  type AlertDialogController as UIAlertDialogController,
} from '@ui-sdk/react/alert-dialog';
import * as React from 'react';

import { useMergedRef } from '../../helpers/merged-ref';
import {
  BaseDialogContent,
  BaseDialogDescription,
  BaseDialogTitle,
  type BaseDialogContentProps,
  type BaseDialogDescriptionProps,
  type BaseDialogTitleProps,
} from '../base-dialog/base-dialog';

/*
 * Radix Themes' AlertDialog on ui-sdk's: Root and Trigger are ui-sdk's,
 * Content adds the backdrop to the popup, and ui-sdk's Close becomes Radix's
 * Action and Cancel. As in Radix, Cancel gets the focus when the dialog
 * opens. See docs/decisions/0013-alert-dialog.md.
 */

// Root and Trigger

export type AlertDialogRootProps = React.ComponentProps<typeof UIAlertDialog>;

/**
 * ui-sdk's AlertDialog, unchanged: holds the open state (`open`,
 * `defaultOpen`, `onOpenChange`). Renders no element. Unlike a Dialog, it
 * doesn't close on a press outside.
 */
export const AlertDialogRoot: typeof UIAlertDialog = UIAlertDialog;

export type AlertDialogTriggerProps = React.ComponentProps<typeof UIAlertDialogTrigger>;

/**
 * ui-sdk's AlertDialogTrigger, unchanged: a `button` that opens the dialog.
 * Give it a look with `render`: `<AlertDialog.Trigger render={<Button />}>`.
 */
export const AlertDialogTrigger: typeof UIAlertDialogTrigger = UIAlertDialogTrigger;

export type AlertDialogController = UIAlertDialogController;

/**
 * Opens, closes and inspects a Root from anywhere, and links Triggers rendered
 * outside it: pass it as `controller` to both.
 */
export const createAlertDialogController: typeof createUIAlertDialogController =
  createUIAlertDialogController;

// Content

/** The Cancel the dialog focuses when it opens. */
const CancelRefContext = React.createContext<React.RefObject<HTMLElement | null> | null>(null);

export type AlertDialogContentProps = BaseDialogContentProps;

const contentParts = { Backdrop: UIAlertDialogBackdrop, Content: UIAlertDialogContent };

/**
 * The dialog, over a backdrop: `size` (`1` to `4`, responsive), `align`, and
 * the width and height props (`maxWidth` is 600px unless set). When it opens,
 * focus goes to `AlertDialog.Cancel`, the safe choice, or to the first
 * focusable element without one; `initialFocus` overrides that.
 */
export function AlertDialogContent(props: AlertDialogContentProps): React.ReactElement {
  const cancelRef = React.useRef<HTMLElement>(null);
  const popupRef = React.useRef<HTMLDivElement>(null);
  const { ref, initialFocus, ...rest } = props;
  // ui-sdk's own default is the first Close part, which may be the Action.
  const focusCancel = React.useCallback(
    () => cancelRef.current ?? popupRef.current?.querySelector<HTMLElement>(focusable),
    [],
  );
  return (
    <CancelRefContext.Provider value={cancelRef}>
      <BaseDialogContent
        {...rest}
        ref={useMergedRef(ref, popupRef)}
        initialFocus={initialFocus ?? focusCancel}
        name="AlertDialog"
        parts={contentParts}
      />
    </CancelRefContext.Provider>
  );
}

const focusable = [
  'a[href]',
  'button:not(:disabled)',
  'input:not(:disabled, [type="hidden"])',
  'select:not(:disabled)',
  'textarea:not(:disabled)',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

// Title and Description

export type AlertDialogTitleProps = BaseDialogTitleProps;

/**
 * The dialog's name: an `h2` with Heading's props, at size 5 with a `space-3`
 * margin below. Every alert dialog needs one.
 */
export function AlertDialogTitle(props: AlertDialogTitleProps): React.ReactElement {
  return <BaseDialogTitle {...props} name="AlertDialog" Title={UIAlertDialogTitle} />;
}

export type AlertDialogDescriptionProps = BaseDialogDescriptionProps;

/** What will happen, and whether it can be undone: a `p` with Text's props, at size 3. */
export function AlertDialogDescription(props: AlertDialogDescriptionProps): React.ReactElement {
  return (
    <BaseDialogDescription {...props} name="AlertDialog" Description={UIAlertDialogDescription} />
  );
}

// Action and Cancel

export type AlertDialogActionProps = React.ComponentProps<typeof UIAlertDialogClose>;

/**
 * A button that confirms and closes the dialog: ui-sdk's Close, reporting
 * `value="confirm"` to `onOpenChange` unless given another. Give it a look
 * with `render`: `<AlertDialog.Action render={<Button color="red" />}>`. To
 * keep the dialog open while the action runs, return a Promise from `action`.
 */
export function AlertDialogAction(props: AlertDialogActionProps): React.ReactElement {
  return <UIAlertDialogClose value="confirm" {...props} />;
}

export type AlertDialogCancelProps = React.ComponentProps<typeof UIAlertDialogClose>;

/**
 * A button that closes the dialog without acting: ui-sdk's Close, reporting
 * `value="cancel"`, and focused when the dialog opens. Give it a look with
 * `render`: `<AlertDialog.Cancel render={<Button variant="soft" color="gray" />}>`.
 */
export function AlertDialogCancel(props: AlertDialogCancelProps): React.ReactElement {
  const { ref, ...rest } = props;
  const cancelRef = React.useContext(CancelRefContext);
  return <UIAlertDialogClose value="cancel" {...rest} ref={useMergedRef(ref, cancelRef)} />;
}
