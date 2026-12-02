'use client';

import { Dialog as BaseUIDialog } from '@base-ui/react/dialog';
import * as React from 'react';

import {
  BaseDialogContent,
  BaseDialogDescription,
  BaseDialogTitle,
  type BaseDialogContentProps,
  type BaseDialogDescriptionProps,
  type BaseDialogTitleProps,
} from '../base-dialog/base-dialog';

/*
 * Radix Themes' Dialog on Base UI's: Root, Trigger and Close are Base UI's,
 * and Content bundles the portal, backdrop, viewport and popup. Root also
 * tells Content whether the dialog is modal, since only a modal one covers the
 * page.
 */

type Modal = BaseUIDialog.Root.Props['modal'];

const ModalContext = React.createContext<Modal>(true);

// Root and Trigger

export type DialogRootProps<Payload = unknown> = BaseUIDialog.Root.Props<Payload>;

/**
 * Base UI's Dialog.Root: holds the open state (`open`, `defaultOpen`,
 * `onOpenChange`). Renders no element. Closes on `Esc` and on a press outside
 * unless `disablePointerDismissal` is set. `modal={false}` (or
 * `'trap-focus'`) leaves the page usable: no backdrop, no scroll lock.
 */
export function DialogRoot<Payload = unknown>(props: DialogRootProps<Payload>): React.ReactElement {
  return (
    <ModalContext.Provider value={props.modal ?? true}>
      <BaseUIDialog.Root {...props} />
    </ModalContext.Provider>
  );
}

export type DialogTriggerProps<Payload = unknown> = BaseUIDialog.Trigger.Props<Payload>;

/**
 * Base UI's Dialog.Trigger, unchanged: a `button` that opens the dialog. Give
 * it a look with `render`: `<Dialog.Trigger render={<Button />}>`.
 */
export const DialogTrigger: typeof BaseUIDialog.Trigger = BaseUIDialog.Trigger;

export type DialogHandle<Payload = unknown> = BaseUIDialog.Handle<Payload>;

/** Links a Root to Triggers rendered outside it, and opens or closes it imperatively. */
export const createDialogHandle: typeof BaseUIDialog.createHandle = BaseUIDialog.createHandle;

// Content

export type DialogContentProps = BaseDialogContentProps;

/**
 * The dialog, in a portal over a backdrop: `size` (`1` to `4`, responsive),
 * `align`, and the width and height props (`maxWidth` is 600px unless set).
 * When it opens, focus goes to the first focusable element in it;
 * `initialFocus` overrides that.
 */
export function DialogContent(props: DialogContentProps): React.ReactElement {
  const modal = React.useContext(ModalContext);
  return <BaseDialogContent {...props} modal={modal} name="Dialog" />;
}

// Title and Description

export type DialogTitleProps = BaseDialogTitleProps;

/**
 * The dialog's name: an `h2` with Heading's props, at size 5 with a `space-3`
 * margin below. Every dialog needs one.
 */
export function DialogTitle(props: DialogTitleProps): React.ReactElement {
  return <BaseDialogTitle {...props} name="Dialog" />;
}

export type DialogDescriptionProps = BaseDialogDescriptionProps;

/** What the dialog is for: a `p` with Text's props, at size 3. */
export function DialogDescription(props: DialogDescriptionProps): React.ReactElement {
  return <BaseDialogDescription {...props} name="Dialog" />;
}

// Close

export type DialogCloseProps = BaseUIDialog.Close.Props;

/**
 * Base UI's Dialog.Close, unchanged: a `button` that closes the dialog. Give it
 * a look with `render`: `<Dialog.Close render={<Button variant="soft" />}>`.
 */
export const DialogClose: typeof BaseUIDialog.Close = BaseUIDialog.Close;
