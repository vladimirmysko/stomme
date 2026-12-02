'use client';

import { Popover as BaseUIPopover } from '@base-ui/react/popover';
import type * as React from 'react';

import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { sizePropDefs } from '../../props/layout.props';
import type { PropsOf } from '../../props/prop-def';
import { splitPositioningProps, type PopperPositioningProps } from '../base-popper/base-popper';
import { PortalTheme } from '../theme/portal-theme';
import { popoverDefaults, popoverPopupPropDefs, type PopoverSize } from './popover.props';

/*
 * Radix Themes' Popover on Base UI's: Root, Trigger and Close are Base UI's,
 * and Content bundles the portal, positioner and popup. Radix's Anchor has no
 * part here: Content takes Base UI's `anchor` prop instead.
 */

// Root, Trigger and Close

export type PopoverRootProps<Payload = unknown> = BaseUIPopover.Root.Props<Payload>;

/**
 * Base UI's Popover.Root, unchanged: holds the open state (`open`,
 * `defaultOpen`, `onOpenChange`). Renders no element. Closes on `Esc` and on a
 * press outside. Not modal unless `modal` is set: `true` locks the page's
 * scroll and traps focus, `'trap-focus'` only traps focus.
 */
export const PopoverRoot: typeof BaseUIPopover.Root = BaseUIPopover.Root;

export type PopoverTriggerProps<Payload = unknown> = BaseUIPopover.Trigger.Props<Payload>;

/**
 * Base UI's Popover.Trigger, unchanged: a `button` that toggles the popover;
 * `openOnHover` opens it on hover too. Give it a look with `render`:
 * `<Popover.Trigger render={<Button />}>`.
 */
export const PopoverTrigger: typeof BaseUIPopover.Trigger = BaseUIPopover.Trigger;

export type PopoverCloseProps = BaseUIPopover.Close.Props;

/**
 * Base UI's Popover.Close, unchanged: a `button` that closes the popover.
 * Give it a look with `render`: `<Popover.Close render={<Button />}>`.
 */
export const PopoverClose: typeof BaseUIPopover.Close = BaseUIPopover.Close;

export type PopoverHandle<Payload = unknown> = BaseUIPopover.Handle<Payload>;

/** Links a Root to Triggers rendered outside it, and opens or closes it imperatively. */
export const createPopoverHandle: typeof BaseUIPopover.createHandle = BaseUIPopover.createHandle;

// Content

const popupPropDefs = { ...popoverPopupPropDefs, ...sizePropDefs };

type PopoverContentOwnProps = PropsOf<typeof sizePropDefs> &
  PopperPositioningProps & {
    /** `1` to `4`, responsive: padding and corner radius. `2` by default. */
    size?: Responsive<PopoverSize> | undefined;
    /** The element to portal into; `document.body` by default. */
    container?: BaseUIPopover.Portal.Props['container'];
    /** Keep the popover in the DOM while closed, hidden. */
    keepMounted?: boolean | undefined;
  };

export interface PopoverContentProps
  extends Omit<BaseUIPopover.Popup.Props, keyof PopoverContentOwnProps>, PopoverContentOwnProps {}

/**
 * The popover, in a portal, placed against the trigger: `size` (`1` to `4`,
 * responsive) and the width and height props (`maxWidth` is 480px unless
 * set); it is at least as wide as the trigger. As in Radix Themes it sits 8px
 * below the trigger, aligned to its start, and keeps 10px from the viewport's
 * edges; `side`, `sideOffset`, `align`, `alignOffset` and `collisionPadding`
 * change that. When it opens, focus goes to its first focusable element;
 * `initialFocus` and `finalFocus` change where focus goes. Other props go to
 * the popup, `ref` and `render` included.
 */
export function PopoverContent(props: PopoverContentProps): React.ReactElement {
  const [
    positioning,
    { container, keepMounted, size = popoverDefaults.size, className, style, ...rest },
  ] = splitPositioningProps(props);
  const own = extractProps(
    { ...rest, size, className: undefined, style: undefined },
    popupPropDefs,
    'st-PopperContent st-PopoverPopup',
  );
  return (
    <BaseUIPopover.Portal container={container} keepMounted={keepMounted}>
      <PortalTheme className="st-PopoverTheme">
        <BaseUIPopover.Positioner className="st-PopoverPositioner" {...positioning}>
          <BaseUIPopover.Popup
            {...own}
            className={mergeClassName(own.className, className)}
            style={mergeStyle(own.style, style)}
          />
        </BaseUIPopover.Positioner>
      </PortalTheme>
    </BaseUIPopover.Portal>
  );
}
