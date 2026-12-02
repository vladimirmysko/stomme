import type { PropDef } from '../../props/prop-def';

export const insetSides = ['all', 'x', 'y', 'top', 'bottom', 'left', 'right'] as const;
export type InsetSide = (typeof insetSides)[number];

export const insetClips = ['border-box', 'padding-box'] as const;
export type InsetClip = (typeof insetClips)[number];

/** `current` restores the container's padding on the bled sides; `0` removes it. */
export const insetPaddings = ['current', '0'] as const;
export type InsetPadding = (typeof insetPaddings)[number];

type Edge = 'top' | 'right' | 'bottom' | 'left';
type Corner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

const edges: readonly Edge[] = ['top', 'right', 'bottom', 'left'];
const corners: readonly Corner[] = ['top-left', 'top-right', 'bottom-left', 'bottom-right'];

/*
 * A container that Inset bleeds into sets `--inset-padding-<edge>` (its
 * padding inside the border), `--inset-border-width` and
 * `--inset-border-radius`. `clip` turns them into the `-calc` properties the
 * sides read: `border-box` stops at the inner edge of the border, so the
 * border shows around the content; `padding-box` runs under the border to
 * the container's outer edge. The names and values are Radix's.
 */
const clipRules: Record<InsetClip, Record<string, string>> = {
  'border-box': {
    '--inset-border-radius-calc':
      'calc(var(--inset-border-radius, 0px) - var(--inset-border-width, 0px))',
    ...Object.fromEntries(
      edges.map((edge) => [`--inset-padding-${edge}-calc`, `var(--inset-padding-${edge}, 0px)`]),
    ),
  },
  'padding-box': {
    '--inset-border-radius-calc': 'var(--inset-border-radius, 0px)',
    ...Object.fromEntries(
      edges.map((edge) => [
        `--inset-padding-${edge}-calc`,
        `calc(var(--inset-padding-${edge}, 0px) + var(--inset-border-width, 0px))`,
      ]),
    ),
  },
};

/** The edges each side bleeds over, and the corners it rounds. */
const sideShapes: Record<InsetSide, { edges: readonly Edge[]; corners: readonly Corner[] }> = {
  all: { edges, corners },
  x: { edges: ['right', 'left'], corners: [] },
  y: { edges: ['top', 'bottom'], corners: [] },
  top: { edges: ['top', 'right', 'left'], corners: ['top-left', 'top-right'] },
  bottom: { edges: ['right', 'bottom', 'left'], corners: ['bottom-left', 'bottom-right'] },
  left: { edges: ['top', 'bottom', 'left'], corners: ['top-left', 'bottom-left'] },
  right: { edges: ['top', 'right', 'bottom'], corners: ['top-right', 'bottom-right'] },
};

/**
 * The CSS of one side. A bled edge pulls the margin out by the container's
 * padding through `--margin-<edge>-override`, which the margin utilities read,
 * so `mt` and the rest still add to it. inset.css repeats `all` and
 * `border-box` as the defaults.
 */
function sideDeclarations(side: InsetSide): Record<string, string> {
  const shape = sideShapes[side];
  const result: Record<string, string> = {};
  for (const edge of edges) {
    result[`--margin-${edge}-override`] = shape.edges.includes(edge)
      ? `calc(var(--margin-${edge}) - var(--inset-padding-${edge}-calc))`
      : `var(--margin-${edge})`;
  }
  for (const corner of corners) {
    result[`border-${corner}-radius`] = shape.corners.includes(corner)
      ? 'var(--inset-border-radius-calc)'
      : '0px';
  }
  return result;
}

type PaddingKey = 'p' | 'px' | 'py' | 'pt' | 'pr' | 'pb' | 'pl';

function padding(className: PaddingKey, sides: readonly Edge[]): PropDef<InsetPadding, false> {
  return {
    className,
    properties: [],
    values: insetPaddings,
    arbitrary: false,
    rules: (value) => ({
      '&': Object.fromEntries(
        sides.map((edge) => [
          `padding-${edge}`,
          value === 'current' ? `var(--inset-padding-${edge}-calc)` : '0px',
        ]),
      ),
    }),
    scope: '.st-Inset',
  };
}

/** Shorthands before longhands, so `pt` wins over `py` over `p` at a breakpoint. */
export const insetPropDefs: {
  side: PropDef<InsetSide, false>;
  clip: PropDef<InsetClip, false>;
} & Record<PaddingKey, PropDef<InsetPadding, false>> = {
  side: {
    className: 'side',
    properties: [],
    values: insetSides,
    arbitrary: false,
    rules: (value) => ({ '&': sideDeclarations(value) }),
    scope: '.st-Inset',
  },
  clip: {
    className: 'clip',
    properties: [],
    values: insetClips,
    arbitrary: false,
    rules: (value) => ({ '&': clipRules[value] }),
    scope: '.st-Inset',
  },
  p: padding('p', edges),
  px: padding('px', ['left', 'right']),
  py: padding('py', ['top', 'bottom']),
  pt: padding('pt', ['top']),
  pr: padding('pr', ['right']),
  pb: padding('pb', ['bottom']),
  pl: padding('pl', ['left']),
};
