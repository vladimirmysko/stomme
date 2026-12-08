'use client';

import { Drawer as BaseUIDrawer } from '@base-ui/react/drawer';
import * as React from 'react';

import { classNames } from '../../helpers/class-names';
import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import { typographyPartProps, type TypographyPartOwnProps } from '../../helpers/typography-part';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { sizePropDefs } from '../../props/layout.props';
import type { PropsOf } from '../../props/prop-def';
import { PortalTheme } from '../theme/portal-theme';
import { drawerDefaults, drawerPopupPropDefs, type DrawerSize } from './drawer.props';

/*
 * Base UI's Drawer with the look of Radix Themes' Dialog, which Radix has no
 * drawer to match. Root, Trigger, Close, Provider and VirtualKeyboardProvider
 * are Base UI's; Content bundles the portal, backdrop, viewport, popup and
 * Base UI's Content, and Title and Description are set in the type scale. Root
 * also tells the parts that need it which way the drawer swipes (so which
 * edge it sits on), whether it is modal, and whether it has snap points.
 */

type Modal = BaseUIDrawer.Root.Props['modal'];
type SwipeDirection = NonNullable<BaseUIDrawer.Root.Props['swipeDirection']>;

interface DrawerContextValue {
  modal: Modal;
  swipeDirection: SwipeDirection;
  hasSnapPoints: boolean;
}

const DrawerContext = React.createContext<DrawerContextValue>({
  modal: true,
  swipeDirection: 'down',
  hasSnapPoints: false,
});

// Root and Trigger

export type DrawerRootProps<Payload = unknown> = BaseUIDrawer.Root.Props<Payload>;

/**
 * Base UI's Drawer.Root: holds the open state (`open`, `defaultOpen`,
 * `onOpenChange`). Renders no element. `swipeDirection` is the way the drawer
 * is swiped away, and so the edge it comes from: `'down'` (the default) for a
 * bottom sheet, `'up'`, `'left'` or `'right'`. Closes on `Esc`, a press outside
 * and a swipe, unless `disablePointerDismissal` is set. `snapPoints` (up or
 * down only) stop the drawer part-way. `modal={false}` (or `'trap-focus'`)
 * leaves the page usable: no backdrop, no scroll lock.
 */
export function DrawerRoot<Payload = unknown>(props: DrawerRootProps<Payload>): React.ReactElement {
  const { modal = true, swipeDirection = 'down', snapPoints } = props;
  const hasSnapPoints = snapPoints !== undefined && snapPoints.length > 0;
  const context = React.useMemo(
    () => ({ modal, swipeDirection, hasSnapPoints }),
    [modal, swipeDirection, hasSnapPoints],
  );
  return (
    <DrawerContext.Provider value={context}>
      <BaseUIDrawer.Root {...props} />
    </DrawerContext.Provider>
  );
}

export type DrawerTriggerProps<Payload = unknown> = BaseUIDrawer.Trigger.Props<Payload>;

/**
 * Base UI's Drawer.Trigger, unchanged: a `button` that opens the drawer. Give
 * it a look with `render`: `<Drawer.Trigger render={<Button />}>`.
 */
export const DrawerTrigger: typeof BaseUIDrawer.Trigger = BaseUIDrawer.Trigger;

export type DrawerHandle<Payload = unknown> = BaseUIDrawer.Handle<Payload>;

/** Links a Root to Triggers rendered outside it, and opens or closes it imperatively. */
export const createDrawerHandle: typeof BaseUIDrawer.createHandle = BaseUIDrawer.createHandle;

export type DrawerCloseProps = BaseUIDrawer.Close.Props;

/**
 * Base UI's Drawer.Close, unchanged: a `button` that closes the drawer. Give it
 * a look with `render`: `<Drawer.Close render={<Button variant="soft" />}>`.
 */
export const DrawerClose: typeof BaseUIDrawer.Close = BaseUIDrawer.Close;

// Content

const popupPropDefs = { ...drawerPopupPropDefs, ...sizePropDefs };

type DrawerContentOwnProps = PropsOf<typeof sizePropDefs> & {
  /** `1` to `4`, responsive: padding and corner radius. `3` by default. */
  size?: Responsive<DrawerSize> | undefined;
  /** The element to portal into; `document.body` by default. */
  container?: BaseUIDrawer.Portal.Props['container'];
  /** Keep the drawer in the DOM while closed, hidden. */
  keepMounted?: boolean | undefined;
};

export interface DrawerContentProps
  extends Omit<BaseUIDrawer.Popup.Props, keyof DrawerContentOwnProps>, DrawerContentOwnProps {}

/**
 * The drawer, in a portal over a backdrop, against the edge the Root's
 * `swipeDirection` names: `size` (`1` to `4`, responsive) and the width and
 * height props (a side drawer is at most 420px wide and a top or bottom one
 * 600px, unless `maxWidth` is set). Its children sit in Base UI's Content,
 * which scrolls and lets a mouse select text without swiping. When it opens,
 * focus goes to the drawer itself, so a touch keyboard doesn't pop up;
 * `initialFocus` picks an element instead, and `finalFocus` where focus goes
 * when it closes. Props other than the portal's (`container`, `keepMounted`) go to the
 * popup, `ref` and `render` included.
 */
export function DrawerContent(props: DrawerContentProps): React.ReactElement {
  const {
    size = drawerDefaults.size,
    container,
    keepMounted,
    className,
    style,
    children,
    ...rest
  } = props;
  const { modal, swipeDirection, hasSnapPoints } = React.useContext(DrawerContext);
  const own = extractProps(
    { ...rest, size, className: undefined, style: undefined },
    popupPropDefs,
    classNames(
      'st-DrawerPopup',
      `st-swipe-${swipeDirection}`,
      hasSnapPoints && 'st-has-snap-points',
    ),
  );
  return (
    <BaseUIDrawer.Portal container={container} keepMounted={keepMounted}>
      <PortalTheme className="st-DrawerTheme">
        {modal === true && <BaseUIDrawer.Backdrop className="st-DrawerBackdrop" />}
        <BaseUIDrawer.Viewport
          className={classNames(
            'st-DrawerViewport',
            `st-swipe-${swipeDirection}`,
            modal !== true && 'st-non-modal',
          )}
        >
          <BaseUIDrawer.Popup
            {...own}
            className={mergeClassName(own.className, className)}
            style={mergeStyle(own.style, style)}
          >
            <BaseUIDrawer.Content className="st-DrawerContent">{children}</BaseUIDrawer.Content>
          </BaseUIDrawer.Popup>
        </BaseUIDrawer.Viewport>
      </PortalTheme>
    </BaseUIDrawer.Portal>
  );
}

// Title and Description

export interface DrawerTitleProps
  extends Omit<BaseUIDrawer.Title.Props, keyof TypographyPartOwnProps>, TypographyPartOwnProps {}

/**
 * The drawer's name, which Base UI links to it with `aria-labelledby`: an `h2`
 * with Heading's props, at size 5 with its leading trimmed above and a
 * `space-3` margin below. Every drawer needs one.
 */
export function DrawerTitle(props: DrawerTitleProps): React.ReactElement {
  const { size = '5', trim = 'start', mb = '3', ...rest } = props;
  return (
    <BaseUIDrawer.Title
      {...typographyPartProps({ ...rest, size, trim, mb }, 'heading', 'st-DrawerTitle')}
    />
  );
}

export interface DrawerDescriptionProps
  extends
    Omit<BaseUIDrawer.Description.Props, keyof TypographyPartOwnProps>,
    TypographyPartOwnProps {}

/**
 * What the drawer is about, which Base UI links to it with `aria-describedby`:
 * a `p` with Text's props, at size 3.
 */
export function DrawerDescription(props: DrawerDescriptionProps): React.ReactElement {
  const { size = '3', ...rest } = props;
  return (
    <BaseUIDrawer.Description
      {...typographyPartProps({ ...rest, size }, 'text', 'st-DrawerDescription')}
    />
  );
}

// Swipe to open

export type DrawerSwipeAreaProps = BaseUIDrawer.SwipeArea.Props;

/**
 * Base UI's Drawer.SwipeArea: an invisible strip along the edge the drawer
 * comes from, which opens it when swiped inwards. Put it inside the Root; it
 * is fixed to the viewport's edge, 20px deep, until `className` or `style`
 * change that. `swipeDirection` defaults to the opposite of the Root's.
 */
export function DrawerSwipeArea(props: DrawerSwipeAreaProps): React.ReactElement {
  const { className, style, ...rest } = props;
  const { swipeDirection } = React.useContext(DrawerContext);
  return (
    <BaseUIDrawer.SwipeArea
      {...rest}
      className={mergeClassName(
        classNames('st-DrawerSwipeArea', `st-swipe-${swipeDirection}`),
        className,
      )}
      style={style}
    />
  );
}

// Indent

export type DrawerProviderProps = BaseUIDrawer.Provider.Props;

/**
 * Base UI's Drawer.Provider, unchanged: tells `Drawer.Indent` when any drawer
 * inside it is open. Renders no element.
 */
export const DrawerProvider: typeof BaseUIDrawer.Provider = BaseUIDrawer.Provider;

export type DrawerIndentProps = BaseUIDrawer.Indent.Props;

/**
 * Base UI's Drawer.Indent: wraps the page's main UI, which steps back (scales
 * down, rounds its top corners) while a drawer is open, following a swipe.
 * Made for a bottom drawer. Needs a `Drawer.Provider` around it and the
 * drawers, and a `Drawer.IndentBackground` before it.
 */
export function DrawerIndent(props: DrawerIndentProps): React.ReactElement {
  const { className, ...rest } = props;
  return <BaseUIDrawer.Indent {...rest} className={mergeClassName('st-DrawerIndent', className)} />;
}

export type DrawerIndentBackgroundProps = BaseUIDrawer.IndentBackground.Props;

/**
 * Base UI's Drawer.IndentBackground: the dark layer behind `Drawer.Indent`
 * that shows around it while it is scaled down. Goes before the Indent, in
 * the same parent.
 */
export function DrawerIndentBackground(props: DrawerIndentBackgroundProps): React.ReactElement {
  const { className, ...rest } = props;
  return (
    <BaseUIDrawer.IndentBackground
      {...rest}
      className={mergeClassName('st-DrawerIndentBackground', className)}
    />
  );
}

// Virtual keyboard

export type DrawerVirtualKeyboardProviderProps = BaseUIDrawer.VirtualKeyboardProvider.Props;

/**
 * Base UI's Drawer.VirtualKeyboardProvider, unchanged: put it inside the Root
 * of a bottom drawer with form fields, around its Content, so the focused
 * field stays visible when the software keyboard opens. Sets `--drawer-keyboard-inset` on the viewport. Renders no
 * element.
 */
export const DrawerVirtualKeyboardProvider: typeof BaseUIDrawer.VirtualKeyboardProvider =
  BaseUIDrawer.VirtualKeyboardProvider;
