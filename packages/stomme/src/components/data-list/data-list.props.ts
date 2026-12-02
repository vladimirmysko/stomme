import type { PropDef } from '../../props/prop-def';
import { alignmentToken } from '../../props/values';

export const dataListOrientations = ['horizontal', 'vertical'] as const;
export type DataListOrientation = (typeof dataListOrientations)[number];

export const dataListSizes = ['1', '2', '3'] as const;
export type DataListSize = (typeof dataListSizes)[number];

/** Which ends of the list lose the leading of their outer lines. */
export const dataListTrims = ['normal', 'start', 'end', 'both'] as const;
export type DataListTrim = (typeof dataListTrims)[number];

export const dataListItemAligns = ['start', 'center', 'end', 'baseline', 'stretch'] as const;
export type DataListItemAlign = (typeof dataListItemAligns)[number];

/*
 * Orientation lays out the root and sets `--data-list-*` properties that the
 * items, labels and values read in data-list.css. Setting properties instead
 * of styling the items keeps an item's `align` and a label's `minWidth`
 * winning at every breakpoint: they are utilities on the parts themselves.
 * `horizontal` repeats data-list.css's defaults so it undoes `vertical` at a
 * wider breakpoint.
 */
const orientationRules: Record<DataListOrientation, Record<string, string>> = {
  horizontal: {
    display: 'grid',
    'grid-template-columns': 'auto 1fr',
    '--data-list-item-display': 'grid',
    '--data-list-item-align': 'baseline',
    '--data-list-label-min-width': '120px',
    '--data-list-value-trim': '1',
  },
  vertical: {
    display: 'flex',
    'flex-direction': 'column',
    '--data-list-item-display': 'flex',
    '--data-list-item-align': 'normal',
    '--data-list-label-min-width': '0px',
    '--data-list-value-trim': '0',
  },
};

/** The gap between items; the font size comes from Text's `size`, which shares the class. */
const sizeGaps: Record<DataListSize, string> = {
  '1': 'var(--space-3)',
  '2': 'var(--space-4)',
  '3': 'calc(var(--space-4) * 1.25)',
};

/*
 * `initial` makes the item margins fall back to zero (see data-list.css), so
 * `normal` at a wider breakpoint undoes a trim at a narrower one.
 */
const trimStart = 'var(--data-list-leading-trim-start)';
const trimEnd = 'var(--data-list-leading-trim-end)';
const trimRules: Record<DataListTrim, Record<string, string>> = {
  normal: { '--data-list-trim-start': 'initial', '--data-list-trim-end': 'initial' },
  start: { '--data-list-trim-start': trimStart, '--data-list-trim-end': 'initial' },
  end: { '--data-list-trim-start': 'initial', '--data-list-trim-end': trimEnd },
  both: { '--data-list-trim-start': trimStart, '--data-list-trim-end': trimEnd },
};

export const dataListRootPropDefs: {
  orientation: PropDef<DataListOrientation, false>;
  size: PropDef<DataListSize, false>;
  trim: PropDef<DataListTrim, false>;
} = {
  /** Labels in a column beside their values (`horizontal`) or above them (`vertical`). */
  orientation: {
    className: 'orientation',
    properties: [],
    values: dataListOrientations,
    arbitrary: false,
    scope: '.st-DataListRoot',
    rules: (orientation) => ({ '&': orientationRules[orientation] }),
  },
  /** The gap between items. */
  size: {
    className: 'size',
    properties: [],
    values: dataListSizes,
    arbitrary: false,
    scope: '.st-DataListRoot',
    rules: (size) => ({ '&': { gap: sizeGaps[size] } }),
  },
  /**
   * Drops the leading above the first item (`start`), below the last (`end`)
   * or both, so the text lines up with the edges of the list.
   */
  trim: {
    className: 'trim',
    properties: [],
    values: dataListTrims,
    arbitrary: false,
    scope: '.st-DataListRoot',
    rules: (trim) => ({ '&': trimRules[trim] }),
  },
};

/*
 * In a horizontal list a value may reach 0.25em past its row, so a badge or a
 * button in it doesn't make the row taller than its text. Each alignment lets
 * it reach out only where that keeps the alignment: not at the top when
 * aligned to the start, from both sides when centred, never when stretched.
 * The first and last items stay inside the list unless centred.
 */
const reach = '-0.25em';
type ValueTrims = [start: string, end: string, firstStart: string, lastEnd: string];
const valueTrims: Record<DataListItemAlign, ValueTrims> = {
  baseline: [reach, reach, '0px', '0px'],
  start: ['0px', reach, '0px', '0px'],
  center: [reach, reach, reach, reach],
  end: [reach, '0px', '0px', '0px'],
  stretch: ['0px', '0px', '0px', '0px'],
};

export const dataListItemPropDefs: { align: PropDef<DataListItemAlign, false> } = {
  /** How the label and the value line up. `baseline` by default in a horizontal list. */
  align: {
    className: 'ai',
    properties: [],
    values: dataListItemAligns,
    arbitrary: false,
    scope: '.st-DataListItem',
    rules: (align) => {
      const [start, end, firstStart, lastEnd] = valueTrims[align];
      return {
        '&': {
          'align-items': alignmentToken(align),
          '--data-list-value-trim-start': start,
          '--data-list-value-trim-end': end,
          '--data-list-first-item-value-trim-start': firstStart,
          '--data-list-last-item-value-trim-end': lastEnd,
        },
      };
    },
  },
};

export const dataListDefaults: { orientation: DataListOrientation; size: DataListSize } = {
  orientation: 'horizontal',
  size: '2',
};
