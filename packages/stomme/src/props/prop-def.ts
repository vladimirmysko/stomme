import type { Breakpoint, Responsive } from './breakpoints';

/**
 * A responsive prop that becomes utility classes.
 *
 * The same definition drives the component at runtime and
 * scripts/generate-utilities.ts, which writes the CSS for every value at every
 * breakpoint. Both sides get their names from `utilityClass` and
 * `utilityProperty` below, so they can't drift apart. See
 * docs/decisions/0006-layout-components.md.
 */
export interface PropDef<Value extends string = string, Arbitrary extends boolean = boolean> {
  /** Class stem: `p` gives `st-r-p-3`, `md:st-r-p-3`, and `st-r-p` for other values. */
  className: string;
  /** CSS properties the prop sets. With `rules`, only arbitrary values use them. */
  properties: readonly string[];
  /** Values that get a class of their own. */
  values: readonly Value[];
  /** Whether any other string is accepted. It is set through an inline custom property. */
  arbitrary: Arbitrary;
  /** CSS value of a listed value. Defaults to the value itself. */
  token?(value: Value): string;
  /**
   * The CSS of a listed value, when it isn't one value for every property:
   * declarations by selector, where `&` stands for the utility class
   * (`'&'`, `'&::before'`). Replaces `properties` and `token` for listed values.
   */
  rules?(value: Value): Readonly<Record<string, Readonly<Record<string, string>>>>;
  /** Rewrites any other value before it is set. */
  parse?(value: string): string;
  /**
   * Sets each property through a custom property a component can adjust, as
   * Radix Themes' margins do: `mt="2"` sets `--margin-top`, and `margin-top`
   * reads `var(--margin-top-override, var(--margin-top))`. A ghost Button
   * defines the override to add its negative offset. Values in `direct` set
   * the properties themselves and can't be adjusted (`auto`). Not combined
   * with `rules`. See docs/decisions/0011-margin-overrides.md.
   */
  override?: { direct: readonly Value[] };
  /** Limits the classes to one component, as `<scope>:where(.<class>)`. */
  scope?: string;
}

export type PropDefs = Record<string, PropDef>;

type PropValue<Def> =
  Def extends PropDef<infer Value, infer Arbitrary>
    ? Arbitrary extends true
      ? Value | (string & {})
      : Value
    : never;

/** Component props for a set of definitions: every one optional and responsive. */
export type PropsOf<Defs> = { [Key in keyof Defs]?: Responsive<PropValue<Defs[Key]>> };

/** The class for `value` at `breakpoint`; `value` is omitted for the arbitrary-value class. */
export function utilityClass(def: PropDef, breakpoint: Breakpoint, value?: string): string {
  const prefix = breakpoint === 'initial' ? '' : `${breakpoint}:`;
  return `${prefix}st-r-${def.className}${value === undefined ? '' : `-${value}`}`;
}

/** The custom property that carries an arbitrary value at `breakpoint`. */
export function utilityProperty(def: PropDef, breakpoint: Breakpoint): string {
  return `--st-${def.className}${breakpoint === 'initial' ? '' : `-${breakpoint}`}`;
}
