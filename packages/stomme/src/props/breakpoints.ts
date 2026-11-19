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

/** Maps every value of a responsive prop, keeping its breakpoints: a Button's size to its Spinner's. */
export function mapResponsive<T, U>(value: Responsive<T>, map: (item: T) => U): Responsive<U>;
export function mapResponsive<T, U>(
  value: Responsive<T> | undefined,
  map: (item: T) => U,
): Responsive<U> | undefined;
export function mapResponsive<T, U>(
  value: Responsive<T> | undefined,
  map: (item: T) => U,
): Responsive<U> | undefined {
  if (value === undefined) return undefined;
  if (typeof value !== 'object' || value === null) return map(value);
  const result: Partial<Record<Breakpoint, U>> = {};
  for (const breakpoint of breakpoints) {
    const item = (value as Partial<Record<Breakpoint, T>>)[breakpoint];
    if (item !== undefined) result[breakpoint] = map(item);
  }
  return result;
}
