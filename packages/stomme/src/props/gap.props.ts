import type { PropDef, PropsOf } from './prop-def';
import { spaceToken, spaceValues, type Space } from './values';

type GapPropDef = PropDef<Space, true>;

function gap(className: string, property: string): GapPropDef {
  return {
    className,
    properties: [property],
    values: spaceValues,
    arbitrary: true,
    token: spaceToken,
  };
}

/** `gap` for both axes, `gapX` between columns, `gapY` between rows. */
export const gapPropDefs: Record<'gap' | 'gapX' | 'gapY', GapPropDef> = {
  gap: gap('gap', 'gap'),
  gapX: gap('cg', 'column-gap'),
  gapY: gap('rg', 'row-gap'),
};

export type GapProps = PropsOf<typeof gapPropDefs>;
