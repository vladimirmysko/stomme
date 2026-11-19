import type { AccentColor } from '../colors';
import type { PropDef, PropsOf } from './prop-def';

/*
 * Props shared by the typography components (Text, Heading, Link, Code, …).
 * Each component defines its own `size`, scoped to its class, because the
 * steps mean different things: Heading has tighter line heights, Code and Kbd
 * shrink their font. See docs/decisions/0007-typography-components.md.
 */

/** Steps of the type scale, `--font-size-1` to `--font-size-9`. */
export const textSizes = ['1', '2', '3', '4', '5', '6', '7', '8', '9'] as const;
export type TextSize = (typeof textSizes)[number];

export const fontWeights = ['light', 'regular', 'medium', 'bold'] as const;
export type FontWeight = (typeof fontWeights)[number];

export const textAligns = ['left', 'center', 'right'] as const;
export type TextAlign = (typeof textAligns)[number];

export const leadingTrims = ['normal', 'start', 'end', 'both'] as const;
export type LeadingTrim = (typeof leadingTrims)[number];

export const textWraps = ['wrap', 'nowrap', 'pretty', 'balance'] as const;
export type TextWrap = (typeof textWraps)[number];

/**
 * A `size` definition limited to one component, as
 * `.st-Text:where(.st-r-size-3)`. `declarations` gives the CSS of each step.
 */
export function sizePropDef(
  scope: string,
  declarations: (size: TextSize) => Record<string, string>,
): PropDef<TextSize, false> {
  return {
    className: 'size',
    properties: [],
    values: textSizes,
    arbitrary: false,
    scope,
    rules: (size) => ({ '&': declarations(size) }),
  };
}

export const weightPropDefs: { weight: PropDef<FontWeight, false> } = {
  weight: {
    className: 'weight',
    properties: ['font-weight'],
    values: fontWeights,
    arbitrary: false,
    token: (weight) => `var(--font-weight-${weight})`,
  },
};

export const textAlignPropDefs: { align: PropDef<TextAlign, false> } = {
  align: { className: 'ta', properties: ['text-align'], values: textAligns, arbitrary: false },
};

/*
 * Leading trim removes the space the line height adds above the first line
 * and below the last, so text lines up with the edges of its box. An empty
 * table pseudo-element with a negative margin pulls the content up (or the
 * next element up). `--leading-trim-start` / `-end` let a component tune it to
 * its font, as Heading does.
 */
const trimStart = {
  content: "''",
  display: 'table',
  'margin-bottom':
    'calc(var(--leading-trim-start, var(--default-leading-trim-start)) - var(--line-height, calc(1em * var(--default-line-height))) / 2)',
};
const trimEnd = {
  content: "''",
  display: 'table',
  'margin-top':
    'calc(var(--leading-trim-end, var(--default-leading-trim-end)) - var(--line-height, calc(1em * var(--default-line-height))) / 2)',
};
const noTrim = { content: 'none' };

const trimRules: Record<LeadingTrim, Record<string, Record<string, string>>> = {
  normal: { '&::before': noTrim, '&::after': noTrim },
  start: { '&::before': trimStart, '&::after': noTrim },
  end: { '&::before': noTrim, '&::after': trimEnd },
  both: { '&::before': trimStart, '&::after': trimEnd },
};

export const leadingTrimPropDefs: { trim: PropDef<LeadingTrim, false> } = {
  trim: {
    className: 'lt',
    properties: [],
    values: leadingTrims,
    arbitrary: false,
    rules: (trim) => trimRules[trim],
  },
};

/* `white-space` for wrapping on and off: `text-wrap: nowrap` is newer than the browser baseline. */
const wrapRules: Record<TextWrap, Record<string, string>> = {
  wrap: { 'white-space': 'normal' },
  nowrap: { 'white-space': 'nowrap' },
  pretty: { 'white-space': 'normal', 'text-wrap': 'pretty' },
  balance: { 'white-space': 'normal', 'text-wrap': 'balance' },
};

export const textWrapPropDefs: { wrap: PropDef<TextWrap, false> } = {
  wrap: {
    className: 'tw',
    properties: [],
    values: textWraps,
    arbitrary: false,
    rules: (wrap) => ({ '&': wrapRules[wrap] }),
  },
};

/** `weight`: `light`, `regular`, `medium` or `bold`. */
export type WeightProps = PropsOf<typeof weightPropDefs>;
/** `align`: `left`, `center` or `right`. */
export type TextAlignProps = PropsOf<typeof textAlignPropDefs>;
/** `trim`: trim the leading above the first line (`start`), below the last (`end`) or `both`. */
export type LeadingTrimProps = PropsOf<typeof leadingTrimPropDefs>;
/** `wrap`: `wrap`, `nowrap`, `pretty` or `balance`. */
export type TextWrapProps = PropsOf<typeof textWrapPropDefs>;

export interface TruncateProps {
  /** Cut the text to one line with an ellipsis. The element must be a block or inline-block. */
  truncate?: boolean | undefined;
}

export interface TextColorProps {
  /** Colour the text with step 11 of this scale. */
  color?: AccentColor | undefined;
  /** Use step 12 instead: higher contrast, also for text inside a coloured parent. */
  highContrast?: boolean | undefined;
}
