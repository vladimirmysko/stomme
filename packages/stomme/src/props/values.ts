/** Steps of the space scale, `--space-1` to `--space-9`, plus zero. */
export const spaceValues = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'] as const;

/** The space scale and its negatives, for margins and offsets. */
export const signedSpaceValues = [
  '-9',
  '-8',
  '-7',
  '-6',
  '-5',
  '-4',
  '-3',
  '-2',
  '-1',
  '0',
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
] as const;

export type Space = (typeof spaceValues)[number];
export type SignedSpace = (typeof signedSpaceValues)[number];

/** CSS value of a space step: `3` → `var(--space-3)`, `-3` → its negative. */
export function spaceToken(value: string): string {
  if (value === '0' || value === 'auto') return value;
  if (value.startsWith('-')) return `calc(-1 * var(--space-${value.slice(1)}))`;
  return `var(--space-${value})`;
}

const alignmentKeywords: Record<string, string> = {
  start: 'flex-start',
  end: 'flex-end',
  between: 'space-between',
  around: 'space-around',
  evenly: 'space-evenly',
};

/**
 * CSS value of an alignment keyword. `start` and `end` become `flex-start` and
 * `flex-end`, which follow a reversed flex direction (and mean the same as
 * `start` / `end` in grid).
 */
export function alignmentToken(value: string): string {
  return alignmentKeywords[value] ?? value;
}
