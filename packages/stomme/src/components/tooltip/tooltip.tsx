'use client';

import { Tooltip as BaseUITooltip } from '@base-ui/react/tooltip';
import type * as React from 'react';

import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import { extractProps } from '../../props/extract-props';
import { sizePropDefs } from '../../props/layout.props';
import type { PropsOf } from '../../props/prop-def';
import { splitPositioningProps, type PopperPositioningProps } from '../base-popper/base-popper';
import { Text } from '../text';
import { PortalTheme } from '../theme/portal-theme';
import { tooltipArrowHeight, tooltipDefaults } from './tooltip.props';

/*
 * Radix Themes' Tooltip on Base UI's: one component that wraps its trigger,
 * bundling Base UI's Root, Trigger, Portal, Positioner, Popup and Arrow. The
 * root Theme holds Base UI's Tooltip.Provider with Radix Themes' 200ms delay,
 * as Radix Themes' Theme does.
 */

const popupPropDefs: Pick<typeof sizePropDefs, 'width' | 'minWidth' | 'maxWidth'> = {
  width: sizePropDefs.width,
  minWidth: sizePropDefs.minWidth,
  maxWidth: sizePropDefs.maxWidth,
};

type RootProps = Pick<
  BaseUITooltip.Root.Props,
  | 'open'
  | 'defaultOpen'
  | 'onOpenChange'
  | 'onOpenChangeComplete'
  | 'disableHoverablePopup'
  | 'trackCursorAxis'
  | 'actionsRef'
  | 'disabled'
>;

type TriggerProps = Pick<BaseUITooltip.Trigger.Props, 'delay' | 'closeDelay' | 'closeOnClick'>;

type TooltipOwnProps = RootProps &
  TriggerProps &
  PopperPositioningProps &
  PropsOf<typeof popupPropDefs> & {
    /** What the tooltip says. */
    content: React.ReactNode;
    /** The trigger: one element, which gets the tooltip's event handlers and ARIA. */
    children: React.ReactElement;
    /** The element to portal into; `document.body` by default. */
    container?: BaseUITooltip.Portal.Props['container'];
    /** Keep the tooltip in the DOM while closed, hidden. */
    keepMounted?: boolean | undefined;
  };

export interface TooltipProps
  extends Omit<BaseUITooltip.Popup.Props, keyof TooltipOwnProps>, TooltipOwnProps {}

/** Radix measures `sideOffset` to the arrow's tip; Base UI to the popup. */
function offsetPastArrow(
  sideOffset: NonNullable<PopperPositioningProps['sideOffset']>,
): NonNullable<PopperPositioningProps['sideOffset']> {
  return typeof sideOffset === 'function'
    ? (data) => sideOffset(data) + tooltipArrowHeight
    : sideOffset + tooltipArrowHeight;
}

/**
 * A short label for the element it wraps, shown while that element is
 * hovered or focused: `<Tooltip content="Add to library"><IconButton … /></Tooltip>`.
 * `content` is the text, in Radix Themes' small inverted panel with an arrow,
 * at most 360px wide unless `maxWidth` says otherwise (`width` and `minWidth`
 * too). As in Radix Themes it sits above the trigger, centred, 4px from the
 * arrow's tip, and keeps 10px from the viewport's edges; Base UI's positioning
 * props (`side`, `sideOffset`, `align`, …) change that. It opens after the
 * Theme's 200ms (`delay` and `closeDelay` change it), and at once when focused
 * or when another tooltip was open a moment ago. The open state is Base UI's
 * Root's (`open`, `defaultOpen`, `onOpenChange`, `disabled`, …). Other props
 * go to the popup, `ref` and `render` included.
 */
export function Tooltip(props: TooltipProps): React.ReactElement {
  const [
    positioning,
    {
      content,
      children,
      open,
      defaultOpen,
      onOpenChange,
      onOpenChangeComplete,
      disableHoverablePopup,
      trackCursorAxis,
      actionsRef,
      disabled,
      container,
      keepMounted,
      delay,
      closeDelay,
      closeOnClick,
      className,
      style,
      ...rest
    },
  ] = splitPositioningProps(props, {
    sideOffset: tooltipDefaults.sideOffset,
    collisionPadding: tooltipDefaults.collisionPadding,
  });
  const own = extractProps(
    { ...rest, className: undefined, style: undefined },
    popupPropDefs,
    'st-TooltipPopup',
  );
  return (
    <BaseUITooltip.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      onOpenChangeComplete={onOpenChangeComplete}
      disableHoverablePopup={disableHoverablePopup}
      trackCursorAxis={trackCursorAxis}
      actionsRef={actionsRef}
      disabled={disabled}
    >
      <BaseUITooltip.Trigger
        render={children}
        delay={delay}
        closeDelay={closeDelay}
        closeOnClick={closeOnClick}
      />
      <BaseUITooltip.Portal container={container} keepMounted={keepMounted}>
        <PortalTheme className="st-TooltipTheme">
          <BaseUITooltip.Positioner
            className="st-TooltipPositioner"
            {...positioning}
            sideOffset={offsetPastArrow(positioning.sideOffset ?? tooltipDefaults.sideOffset)}
          >
            <BaseUITooltip.Popup
              {...own}
              className={mergeClassName(own.className, className)}
              style={mergeStyle(own.style, style)}
            >
              <Text render={<p />} size="1" className="st-TooltipText">
                {content}
              </Text>
              <BaseUITooltip.Arrow className="st-TooltipArrow">
                <svg
                  width="10"
                  height="5"
                  viewBox="0 0 30 10"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <polygon points="0,0 30,0 15,10" />
                </svg>
              </BaseUITooltip.Arrow>
            </BaseUITooltip.Popup>
          </BaseUITooltip.Positioner>
        </PortalTheme>
      </BaseUITooltip.Portal>
    </BaseUITooltip.Root>
  );
}
