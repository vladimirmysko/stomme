import type { PropDef } from '../../props/prop-def';
import { alignmentToken } from '../../props/values';

export const gridDisplays = ['none', 'inline-grid', 'grid'] as const;
export const gridTracks = ['1', '2', '3', '4', '5', '6', '7', '8', '9'] as const;
export const gridFlows = ['row', 'column', 'dense', 'row-dense', 'column-dense'] as const;
export const gridAligns = ['start', 'center', 'end', 'baseline', 'stretch'] as const;
export const gridJustifies = ['start', 'center', 'end', 'between'] as const;
export const gridAlignContents = [
  'start',
  'center',
  'end',
  'baseline',
  'between',
  'around',
  'evenly',
  'stretch',
] as const;
export const gridJustifyItems = ['start', 'center', 'end', 'baseline', 'stretch'] as const;

export type GridDisplay = (typeof gridDisplays)[number];
export type GridTracks = (typeof gridTracks)[number];
export type GridFlow = (typeof gridFlows)[number];
export type GridAlign = (typeof gridAligns)[number];
export type GridJustify = (typeof gridJustifies)[number];
export type GridAlignContent = (typeof gridAlignContents)[number];
export type GridJustifyItems = (typeof gridJustifyItems)[number];

/** `3` → three equal tracks that may shrink below their content; other values pass through. */
function tracks(value: string): string {
  return /^\d+$/.test(value) ? `repeat(${value}, minmax(0, 1fr))` : value;
}

export const gridPropDefs: {
  display: PropDef<GridDisplay, false>;
  areas: PropDef<never, true>;
  columns: PropDef<GridTracks, true>;
  rows: PropDef<GridTracks, true>;
  flow: PropDef<GridFlow, false>;
  align: PropDef<GridAlign, false>;
  justify: PropDef<GridJustify, false>;
  alignContent: PropDef<GridAlignContent, false>;
  justifyItems: PropDef<GridJustifyItems, false>;
} = {
  display: {
    className: 'display',
    properties: ['display'],
    values: gridDisplays,
    arbitrary: false,
  },
  areas: { className: 'gta', properties: ['grid-template-areas'], values: [], arbitrary: true },
  columns: {
    className: 'gtc',
    properties: ['grid-template-columns'],
    values: gridTracks,
    arbitrary: true,
    token: tracks,
    parse: tracks,
  },
  rows: {
    className: 'gtr',
    properties: ['grid-template-rows'],
    values: gridTracks,
    arbitrary: true,
    token: tracks,
    parse: tracks,
  },
  flow: {
    className: 'gaf',
    properties: ['grid-auto-flow'],
    values: gridFlows,
    arbitrary: false,
    token: (value) => value.replace('-', ' '),
  },
  align: {
    className: 'ai',
    properties: ['align-items'],
    values: gridAligns,
    arbitrary: false,
    token: alignmentToken,
  },
  justify: {
    className: 'jc',
    properties: ['justify-content'],
    values: gridJustifies,
    arbitrary: false,
    token: alignmentToken,
  },
  alignContent: {
    className: 'ac',
    properties: ['align-content'],
    values: gridAlignContents,
    arbitrary: false,
    token: alignmentToken,
  },
  justifyItems: {
    className: 'ji',
    properties: ['justify-items'],
    values: gridJustifyItems,
    arbitrary: false,
    token: alignmentToken,
  },
};
