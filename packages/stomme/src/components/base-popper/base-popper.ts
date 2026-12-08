import type { Popover as BaseUIPopover } from '@base-ui/react/popover';

/*
 * What the popper parts (HoverCard, Popover, Tooltip) share: the positioner's props
 * that their Content takes, and Radix Themes' defaults for them.
 */

const positioningKeys = [
  'anchor',
  'positionMethod',
  'side',
  'sideOffset',
  'align',
  'alignOffset',
  'collisionBoundary',
  'collisionPadding',
  'sticky',
  'arrowPadding',
  'disableAnchorTracking',
  'collisionAvoidance',
] as const;

/** The positioner's props that a popper's Content takes. Base UI's positioners share them. */
export type PopperPositioningProps = Pick<
  BaseUIPopover.Positioner.Props,
  (typeof positioningKeys)[number]
>;

/** Radix Themes' placement: 8px off the anchor, aligned to its start, 10px from the viewport's edges. */
export const popperPositioningDefaults: {
  align: 'start';
  sideOffset: number;
  collisionPadding: number;
} = {
  align: 'start',
  sideOffset: 8,
  collisionPadding: 10,
};

/**
 * Splits a Content's props into the positioner's, with Radix Themes'
 * defaults (`popperPositioningDefaults` unless given others), and the rest,
 * for the popup.
 */
export function splitPositioningProps<Props extends PopperPositioningProps>(
  props: Props,
  defaults: PopperPositioningProps = popperPositioningDefaults,
): [PopperPositioningProps, Omit<Props, keyof PopperPositioningProps>] {
  const isPositioningKey = (key: string) => (positioningKeys as readonly string[]).includes(key);
  // A component's defaults may hold more than placement (Autocomplete's do).
  const positioning: Record<string, unknown> = Object.fromEntries(
    Object.entries(defaults).filter(([key]) => isPositioningKey(key)),
  );
  const rest: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(props as Record<string, unknown>)) {
    if (isPositioningKey(key)) {
      if (value !== undefined) positioning[key] = value;
    } else {
      rest[key] = value;
    }
  }
  return [positioning, rest as Omit<Props, keyof PopperPositioningProps>];
}
