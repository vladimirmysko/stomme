import type { PropDef, PropsOf } from './prop-def';
import { signedSpaceValues, spaceToken, type SignedSpace } from './values';

export type Margin = 'auto' | SignedSpace;
export const marginValues: readonly Margin[] = ['auto', ...signedSpaceValues];

type MarginPropDef = PropDef<Margin, true>;

function margin(className: string, properties: readonly string[]): MarginPropDef {
  return { className, properties, values: marginValues, arbitrary: true, token: spaceToken };
}

/** Shorthands first, so `mt` wins over `my` wins over `m` at the same breakpoint. */
export const marginPropDefs: Record<'m' | 'mx' | 'my' | 'mt' | 'mr' | 'mb' | 'ml', MarginPropDef> =
  {
    m: margin('m', ['margin']),
    mx: margin('mx', ['margin-left', 'margin-right']),
    my: margin('my', ['margin-top', 'margin-bottom']),
    mt: margin('mt', ['margin-top']),
    mr: margin('mr', ['margin-right']),
    mb: margin('mb', ['margin-bottom']),
    ml: margin('ml', ['margin-left']),
  };

/** `m`, `mx`, `my`, `mt`, `mr`, `mb`, `ml`: space steps (also negative), `auto` or any CSS margin. */
export type MarginProps = PropsOf<typeof marginPropDefs>;
