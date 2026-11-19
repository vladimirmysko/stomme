import type { PropDef, PropsOf } from './prop-def';
import { signedSpaceValues, spaceToken, type SignedSpace } from './values';

export type Margin = 'auto' | SignedSpace;
export const marginValues: readonly Margin[] = ['auto', ...signedSpaceValues];

type MarginPropDef = PropDef<Margin, true>;

/**
 * Zero is `0px`: a ghost button subtracts its padding from the value with
 * `calc()`, which can't subtract a length from a unitless `0`.
 */
function marginToken(value: string): string {
  return value === '0' ? '0px' : spaceToken(value);
}

/**
 * Every side is a longhand, set through `--margin-<side>` so a component can
 * adjust it (a ghost Button adds its negative offset). `auto` sets the margin
 * itself: an offset can't be added to it. See
 * docs/decisions/0011-margin-overrides.md.
 */
function margin(
  className: string,
  sides: readonly ('top' | 'right' | 'bottom' | 'left')[],
): MarginPropDef {
  return {
    className,
    properties: sides.map((side) => `margin-${side}`),
    values: marginValues,
    arbitrary: true,
    token: marginToken,
    override: { direct: ['auto'] },
  };
}

/** Shorthands first, so `mt` wins over `my` wins over `m` at the same breakpoint. */
export const marginPropDefs: Record<'m' | 'mx' | 'my' | 'mt' | 'mr' | 'mb' | 'ml', MarginPropDef> =
  {
    m: margin('m', ['top', 'right', 'bottom', 'left']),
    mx: margin('mx', ['left', 'right']),
    my: margin('my', ['top', 'bottom']),
    mt: margin('mt', ['top']),
    mr: margin('mr', ['right']),
    mb: margin('mb', ['bottom']),
    ml: margin('ml', ['left']),
  };

/** `m`, `mx`, `my`, `mt`, `mr`, `mb`, `ml`: space steps (also negative), `auto` or any CSS margin. */
export type MarginProps = PropsOf<typeof marginPropDefs>;
