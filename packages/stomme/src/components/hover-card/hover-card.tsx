'use client';

import { PreviewCard as BaseUIPreviewCard } from '@base-ui/react/preview-card';
import type * as React from 'react';

import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { sizePropDefs } from '../../props/layout.props';
import type { PropsOf } from '../../props/prop-def';
import { PortalTheme } from '../theme/portal-theme';
import { hoverCardDefaults, hoverCardPopupPropDefs, type HoverCardSize } from './hover-card.props';

/*
 * Radix Themes' HoverCard on Base UI's PreviewCard: Root is Base UI's,
 * Trigger is Base UI's with Radix's delays, and Content bundles the portal,
 * positioner and popup.
 */

// Root and Trigger

export type HoverCardRootProps<Payload = unknown> = BaseUIPreviewCard.Root.Props<Payload>;

/**
 * Base UI's PreviewCard.Root, unchanged: holds the open state (`open`,
 * `defaultOpen`, `onOpenChange`). Renders no element.
 */
export const HoverCardRoot: typeof BaseUIPreviewCard.Root = BaseUIPreviewCard.Root;

export type HoverCardTriggerProps<Payload = unknown> = BaseUIPreviewCard.Trigger.Props<Payload>;

/**
 * Base UI's PreviewCard.Trigger: an `a` that opens the card on hover and
 * focus. It waits 200ms before opening and 150ms before closing, as in Radix
 * Themes; `delay` and `closeDelay` change that. Give it a look with `render`:
 * `<HoverCard.Trigger render={<Link href="…" />}>`.
 */
export function HoverCardTrigger<Payload = unknown>(
  props: HoverCardTriggerProps<Payload>,
): React.ReactElement {
  const { delay = hoverCardDefaults.delay, closeDelay = hoverCardDefaults.closeDelay } = props;
  return <BaseUIPreviewCard.Trigger {...props} delay={delay} closeDelay={closeDelay} />;
}

export type HoverCardHandle<Payload = unknown> = BaseUIPreviewCard.Handle<Payload>;

/** Links a Root to Triggers rendered outside it, and opens or closes it imperatively. */
export const createHoverCardHandle: typeof BaseUIPreviewCard.createHandle =
  BaseUIPreviewCard.createHandle;

// Content

type PositionerProps = BaseUIPreviewCard.Positioner.Props;

/** The positioner's props that Content takes. */
type HoverCardPositioningProps = Pick<
  PositionerProps,
  | 'anchor'
  | 'positionMethod'
  | 'side'
  | 'sideOffset'
  | 'align'
  | 'alignOffset'
  | 'collisionBoundary'
  | 'collisionPadding'
  | 'sticky'
  | 'arrowPadding'
  | 'disableAnchorTracking'
  | 'collisionAvoidance'
>;

const popupPropDefs = { ...hoverCardPopupPropDefs, ...sizePropDefs };

type HoverCardContentOwnProps = PropsOf<typeof sizePropDefs> &
  HoverCardPositioningProps & {
    /** `1` to `3`, responsive: padding and corner radius. `2` by default. */
    size?: Responsive<HoverCardSize> | undefined;
    /** The element to portal into; `document.body` by default. */
    container?: BaseUIPreviewCard.Portal.Props['container'];
    /** Keep the card in the DOM while closed, hidden. */
    keepMounted?: boolean | undefined;
  };

export interface HoverCardContentProps
  extends
    Omit<BaseUIPreviewCard.Popup.Props, keyof HoverCardContentOwnProps>,
    HoverCardContentOwnProps {}

/**
 * The card, in a portal, placed against the trigger: `size` (`1` to `3`,
 * responsive) and the width and height props (`maxWidth` is 480px unless
 * set). As in Radix Themes it sits 8px below the trigger, aligned to its
 * start, and keeps 10px from the viewport's edges; `side`, `sideOffset`,
 * `align`, `alignOffset` and `collisionPadding` change that. Other props go
 * to the popup, `ref` and `render` included.
 */
export function HoverCardContent(props: HoverCardContentProps): React.ReactElement {
  const {
    container,
    keepMounted,
    anchor,
    positionMethod,
    side,
    sideOffset = hoverCardDefaults.sideOffset,
    align = hoverCardDefaults.align,
    alignOffset,
    collisionBoundary,
    collisionPadding = hoverCardDefaults.collisionPadding,
    sticky,
    arrowPadding,
    disableAnchorTracking,
    collisionAvoidance,
    size = hoverCardDefaults.size,
    className,
    style,
    ...rest
  } = props;
  const own = extractProps(
    { ...rest, size, className: undefined, style: undefined },
    popupPropDefs,
    'st-HoverCardPopup',
  );
  return (
    <BaseUIPreviewCard.Portal container={container} keepMounted={keepMounted}>
      <PortalTheme className="st-HoverCardTheme">
        <BaseUIPreviewCard.Positioner
          className="st-HoverCardPositioner"
          anchor={anchor}
          positionMethod={positionMethod}
          side={side}
          sideOffset={sideOffset}
          align={align}
          alignOffset={alignOffset}
          collisionBoundary={collisionBoundary}
          collisionPadding={collisionPadding}
          sticky={sticky}
          arrowPadding={arrowPadding}
          disableAnchorTracking={disableAnchorTracking}
          collisionAvoidance={collisionAvoidance}
        >
          <BaseUIPreviewCard.Popup
            {...own}
            className={mergeClassName(own.className, className)}
            style={mergeStyle(own.style, style)}
          />
        </BaseUIPreviewCard.Positioner>
      </PortalTheme>
    </BaseUIPreviewCard.Portal>
  );
}
