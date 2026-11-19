/**
 * The colour vocabulary of the system. This file is the single source of truth:
 * `scripts/generate-colors.ts` reads it to emit CSS, and component props read it
 * for their allowed values.
 */

export const accentColors = [
  'gray',
  'gold',
  'bronze',
  'brown',
  'yellow',
  'amber',
  'orange',
  'tomato',
  'red',
  'ruby',
  'crimson',
  'pink',
  'plum',
  'purple',
  'violet',
  'iris',
  'indigo',
  'blue',
  'cyan',
  'teal',
  'jade',
  'green',
  'grass',
  'lime',
  'mint',
  'sky',
] as const;

export type AccentColor = (typeof accentColors)[number];

export const grayColors = ['gray', 'mauve', 'slate', 'sage', 'olive', 'sand'] as const;

export type GrayColor = (typeof grayColors)[number];

/**
 * Scales whose step 9 is light enough to need dark text on top of it.
 * See https://www.radix-ui.com/colors/docs/palette-composition/composing-a-palette
 */
export const brightColors = ['sky', 'mint', 'lime', 'yellow', 'amber'] as const;

export type BrightColor = (typeof brightColors)[number];

// Compile-time check that every bright colour is an accent colour.
brightColors satisfies readonly AccentColor[];

const naturalGrays: Record<AccentColor, GrayColor> = {
  gray: 'gray',
  gold: 'sand',
  bronze: 'sand',
  brown: 'sand',
  yellow: 'sand',
  amber: 'sand',
  orange: 'sand',
  tomato: 'mauve',
  red: 'mauve',
  ruby: 'mauve',
  crimson: 'mauve',
  pink: 'mauve',
  plum: 'mauve',
  purple: 'mauve',
  violet: 'mauve',
  iris: 'slate',
  indigo: 'slate',
  blue: 'slate',
  cyan: 'slate',
  teal: 'sage',
  jade: 'sage',
  green: 'sage',
  grass: 'olive',
  lime: 'olive',
  mint: 'sage',
  sky: 'slate',
};

/** The gray scale that is tinted to sit well next to the given accent. */
export function getNaturalGray(accentColor: AccentColor): GrayColor {
  return naturalGrays[accentColor];
}
