'use client';

import { AlertDialog as BaseUIAlertDialog } from '@base-ui/react/alert-dialog';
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
 * Radix Themes' AlertDialog on Base UI's: Root and Trigger are Base UI's,
 * Content bundles the portal, backdrop, viewport and popup, and Base UI's
 * Close becomes Radix's Action and Cancel. As in Radix, Cancel gets the focus
 * when the dialog opens. See docs/decisions/0013-alert-dialog.md.
 */

// Root and Trigger

export type AlertDialogRootProps<Payload = unknown> = BaseUIAlertDialog.Root.Props<Payload>;

/**
 * Base UI's AlertDialog.Root, unchanged: holds the open state (`open`,
 * `defaultOpen`, `onOpenChange`). Renders no element. Unlike a Dialog, it
 * doesn't close on a press outside.
 */
export const AlertDialogRoot: typeof BaseUIAlertDialog.Root = BaseUIAlertDialog.Root;

export type AlertDialogTriggerProps<Payload = unknown> = BaseUIAlertDialog.Trigger.Props<Payload>;

/**
 * Base UI's AlertDialog.Trigger, unchanged: a `button` that opens the dialog.
 * Give it a look with `render`: `<AlertDialog.Trigger render={<Button />}>`.
 */
export const AlertDialogTrigger: typeof BaseUIAlertDialog.Trigger = BaseUIAlertDialog.Trigger;

export type AlertDialogHandle<Payload = unknown> = BaseUIAlertDialog.Handle<Payload>;

/** Links a Root to Triggers rendered outside it, and opens or closes it imperatively. */
export const createAlertDialogHandle: typeof BaseUIAlertDialog.createHandle =
  BaseUIAlertDialog.createHandle;

// Content

/** The Cancel the dialog focuses when it opens. */
const CancelRefContext = React.createContext<React.RefObject<HTMLElement | null> | null>(null);

export type AlertDialogContentProps = BaseDialogContentProps;

/**
 * The dialog, in a portal over a backdrop: `size` (`1` to `4`, responsive),
 * `align`, and the width and height props (`maxWidth` is 600px unless set).
 * When it opens, focus goes to `AlertDialog.Cancel`, the safe choice, or to
 * the first focusable element without one; `initialFocus` overrides that.
 */
export function AlertDialogContent(props: AlertDialogContentProps): React.ReactElement {
  const cancelRef = React.useRef<HTMLElement>(null);
  const { initialFocus = () => cancelRef.current ?? true, ...rest } = props;
  return (
    <CancelRefContext.Provider value={cancelRef}>
      <BaseDialogContent {...rest} initialFocus={initialFocus} name="AlertDialog" />
    </CancelRefContext.Provider>
  );
}

// Title and Description

export type AlertDialogTitleProps = BaseDialogTitleProps;

/**
 * The dialog's name: an `h2` with Heading's props, at size 5 with a `space-3`
 * margin below. Every alert dialog needs one.
 */
export function AlertDialogTitle(props: AlertDialogTitleProps): React.ReactElement {
  return <BaseDialogTitle {...props} name="AlertDialog" />;
}

export type AlertDialogDescriptionProps = BaseDialogDescriptionProps;

/** What will happen, and whether it can be undone: a `p` with Text's props, at size 3. */
export function AlertDialogDescription(props: AlertDialogDescriptionProps): React.ReactElement {
  return <BaseDialogDescription {...props} name="AlertDialog" />;
}

// Action and Cancel

export type AlertDialogActionProps = BaseUIAlertDialog.Close.Props;

/**
 * A button that confirms and closes the dialog: Base UI's Close. Give it a look
 * with `render`: `<AlertDialog.Action render={<Button color="red" />}>`. To
 * keep the dialog open while the action runs, use a controlled Root and a
 * plain Button instead.
 */
export const AlertDialogAction: typeof BaseUIAlertDialog.Close = BaseUIAlertDialog.Close;

export type AlertDialogCancelProps = BaseUIAlertDialog.Close.Props;

/**
 * A button that closes the dialog without acting: Base UI's Close, focused
 * when the dialog opens. Give it a look with `render`:
 * `<AlertDialog.Cancel render={<Button variant="soft" color="gray" />}>`.
 */
export function AlertDialogCancel(props: AlertDialogCancelProps): React.ReactElement {
  const { ref, ...rest } = props;
  const cancelRef = React.useContext(CancelRefContext);
  return <BaseUIAlertDialog.Close {...rest} ref={useMergedRef(ref, cancelRef)} />;
}
