import type { PropDef, PropsOf } from './prop-def';
import {
  alignmentToken,
  signedSpaceValues,
  spaceToken,
  spaceValues,
  type SignedSpace,
  type Space,
} from './values';

/*
 * Props shared by the layout components (Box, Flex, Grid, Container). Order
 * matters: within a breakpoint, later definitions win, so shorthands come
 * before the longhands they cover (`p` before `px` before `pl`).
 */

type SpacePropDef = PropDef<Space, true>;
type CssPropDef = PropDef<never, true>;

function space(className: string, properties: readonly string[]): SpacePropDef {
  return { className, properties, values: spaceValues, arbitrary: true, token: spaceToken };
}

function css(className: string, properties: readonly string[]): CssPropDef {
  return { className, properties, values: [], arbitrary: true };
}

export const paddingPropDefs: Record<'p' | 'px' | 'py' | 'pt' | 'pr' | 'pb' | 'pl', SpacePropDef> =
  {
    p: space('p', ['padding']),
    px: space('px', ['padding-left', 'padding-right']),
    py: space('py', ['padding-top', 'padding-bottom']),
    pt: space('pt', ['padding-top']),
    pr: space('pr', ['padding-right']),
    pb: space('pb', ['padding-bottom']),
    pl: space('pl', ['padding-left']),
  };

export const sizePropDefs: Record<
  'width' | 'minWidth' | 'maxWidth' | 'height' | 'minHeight' | 'maxHeight',
  CssPropDef
> = {
  width: css('w', ['width']),
  minWidth: css('min-w', ['min-width']),
  maxWidth: css('max-w', ['max-width']),
  height: css('h', ['height']),
  minHeight: css('min-h', ['min-height']),
  maxHeight: css('max-h', ['max-height']),
};

export const positionValues = ['static', 'relative', 'absolute', 'fixed', 'sticky'] as const;
export type Position = (typeof positionValues)[number];

/** Offsets take the signed space scale and `auto`. */
export type Inset = 'auto' | SignedSpace;
export const insetValues: readonly Inset[] = ['auto', ...signedSpaceValues];

type InsetPropDef = PropDef<Inset, true>;

function inset(className: string, properties: readonly string[]): InsetPropDef {
  return { className, properties, values: insetValues, arbitrary: true, token: spaceToken };
}

export const positionPropDefs: {
  position: PropDef<Position, false>;
  inset: InsetPropDef;
  top: InsetPropDef;
  right: InsetPropDef;
  bottom: InsetPropDef;
  left: InsetPropDef;
} = {
  position: {
    className: 'position',
    properties: ['position'],
    values: positionValues,
    arbitrary: false,
  },
  inset: inset('inset', ['inset']),
  top: inset('top', ['top']),
  right: inset('right', ['right']),
  bottom: inset('bottom', ['bottom']),
  left: inset('left', ['left']),
};

export const overflowValues = ['visible', 'hidden', 'clip', 'scroll', 'auto'] as const;
export type Overflow = (typeof overflowValues)[number];

function overflow(className: string, property: string): PropDef<Overflow, false> {
  return { className, properties: [property], values: overflowValues, arbitrary: false };
}

export const overflowPropDefs: Record<
  'overflow' | 'overflowX' | 'overflowY',
  PropDef<Overflow, false>
> = {
  overflow: overflow('overflow', 'overflow'),
  overflowX: overflow('ox', 'overflow-x'),
  overflowY: overflow('oy', 'overflow-y'),
};

const flexFactorValues = ['0', '1'] as const;
type FlexFactor = (typeof flexFactorValues)[number];

export const flexChildPropDefs: {
  flexBasis: CssPropDef;
  flexShrink: PropDef<FlexFactor, true>;
  flexGrow: PropDef<FlexFactor, true>;
} = {
  flexBasis: css('fb', ['flex-basis']),
  flexShrink: {
    className: 'fs',
    properties: ['flex-shrink'],
    values: flexFactorValues,
    arbitrary: true,
  },
  flexGrow: {
    className: 'fg',
    properties: ['flex-grow'],
    values: flexFactorValues,
    arbitrary: true,
  },
};

export const gridChildPropDefs: Record<
  | 'gridArea'
  | 'gridColumn'
  | 'gridColumnStart'
  | 'gridColumnEnd'
  | 'gridRow'
  | 'gridRowStart'
  | 'gridRowEnd',
  CssPropDef
> = {
  gridArea: css('ga', ['grid-area']),
  gridColumn: css('gc', ['grid-column']),
  gridColumnStart: css('gcs', ['grid-column-start']),
  gridColumnEnd: css('gce', ['grid-column-end']),
  gridRow: css('gr', ['grid-row']),
  gridRowStart: css('grs', ['grid-row-start']),
  gridRowEnd: css('gre', ['grid-row-end']),
};

export const selfAlignValues = ['start', 'center', 'end', 'baseline', 'stretch'] as const;
export type SelfAlign = (typeof selfAlignValues)[number];

export const selfAlignPropDefs: Record<'alignSelf' | 'justifySelf', PropDef<SelfAlign, false>> = {
  alignSelf: {
    className: 'as',
    properties: ['align-self'],
    values: selfAlignValues,
    arbitrary: false,
    token: alignmentToken,
  },
  justifySelf: {
    className: 'js',
    properties: ['justify-self'],
    values: selfAlignValues,
    arbitrary: false,
    token: alignmentToken,
  },
};

/** Every layout prop, in the order their utilities are generated. */
export const layoutPropDefs: typeof paddingPropDefs &
  typeof sizePropDefs &
  typeof positionPropDefs &
  typeof overflowPropDefs &
  typeof flexChildPropDefs &
  typeof gridChildPropDefs &
  typeof selfAlignPropDefs = {
  ...paddingPropDefs,
  ...sizePropDefs,
  ...positionPropDefs,
  ...overflowPropDefs,
  ...flexChildPropDefs,
  ...gridChildPropDefs,
  ...selfAlignPropDefs,
};

/** Padding, size, position, overflow, and flex and grid child props. */
export type LayoutProps = PropsOf<typeof layoutPropDefs>;
