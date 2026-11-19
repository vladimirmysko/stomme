/** Breakpoint names, smallest first. `initial` applies at every width. */
export const breakpoints = ['initial', 'xs', 'sm', 'md', 'lg', 'xl'] as const;

export type Breakpoint = (typeof breakpoints)[number];

/** Viewport width, in px, from which each breakpoint applies (mobile first). */
export const breakpointWidths: Record<Exclude<Breakpoint, 'initial'>, number> = {
  xs: 520,
  sm: 768,
  md: 1024,
  lg: 1280,
  xl: 1640,
};

/**
 * A value for every width, or an object of values per breakpoint. Each value
 * applies from its breakpoint upward: `{ initial: '1', md: '3' }`.
 */
export type Responsive<T> = T | Partial<Record<Breakpoint, T>>;
