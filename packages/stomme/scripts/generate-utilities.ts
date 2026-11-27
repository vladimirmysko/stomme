/**
 * Writes src/styles/utilities.css: a class for every value of every responsive
 * prop at every breakpoint, plus the arbitrary-value classes that read an
 * inline custom property.
 *
 * The props come from every `PropDefs` object exported by a `src/**\/*.props.ts`
 * file, so a new component's props get their CSS without registering anywhere.
 * See docs/decisions/0006-layout-components.md.
 */
import { readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { breakpoints, breakpointWidths, type Breakpoint } from '../src/props/breakpoints';
import { utilityClass, utilityProperty, type PropDef, type PropDefs } from '../src/props/prop-def';

const root = join(import.meta.dirname, '..');
const outFile = join(root, 'src/styles/utilities.css');

function isPropDef(value: unknown): value is PropDef {
  if (typeof value !== 'object' || value === null) return false;
  const def = value as Partial<PropDef>;
  return (
    typeof def.className === 'string' &&
    Array.isArray(def.properties) &&
    Array.isArray(def.values) &&
    typeof def.arbitrary === 'boolean'
  );
}

function isPropDefs(value: unknown): value is PropDefs {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
  const entries = Object.values(value);
  return entries.length > 0 && entries.every(isPropDef);
}

/** Every exported prop definition, in file order and then export order. */
export async function collectPropDefs(): Promise<PropDef[]> {
  // Plain node:fs rather than Bun's Glob: the tests import this under Vitest.
  const files = (await readdir(join(root, 'src'), { recursive: true }))
    .filter((file) => file.endsWith('.props.ts'))
    .sort();
  const defs: PropDef[] = [];
  for (const file of files) {
    const module = (await import(join(root, 'src', file))) as Record<string, unknown>;
    for (const exported of Object.values(module)) {
      if (isPropDefs(exported)) defs.push(...Object.values(exported));
    }
  }
  return defs;
}

/** `md:st-r-p-3` → `.md\:st-r-p-3`, wrapped in the def's scope if it has one. */
export function utilitySelector(def: PropDef, breakpoint: Breakpoint, value?: string): string {
  const selector = `.${utilityClass(def, breakpoint, value).replace(/:/g, '\\:')}`;
  return def.scope ? `${def.scope}:where(${selector})` : selector;
}

/** Rules for one breakpoint, keyed by selector. */
function rules(defs: PropDef[], breakpoint: Breakpoint): Map<string, string> {
  const result = new Map<string, string>();
  const add = (selector: string, declarations: string) => {
    const existing = result.get(selector);
    // The same class may come from several components (`display`, `ai`, …);
    // it has to mean the same thing everywhere.
    if (existing !== undefined && existing !== declarations) {
      throw new Error(`${selector} is defined twice: "${existing}" and "${declarations}"`);
    }
    if (existing === undefined) result.set(selector, declarations);
  };
  const each = (def: PropDef, declaration: (property: string) => [string, string]) =>
    declare(Object.fromEntries(def.properties.map(declaration)));
  for (const def of defs) {
    if (def.override && def.rules) {
      throw new Error(`The ${def.className} definition has both override and rules`);
    }
    const direct = (value: string) => !def.override || def.override.direct.includes(value);
    // `value` for each property, or for its custom property when it can be overridden.
    const set = (value: string, overridable: boolean) =>
      each(def, (property) => [overridable ? `--${property}` : property, value]);

    if (def.override) {
      // One rule reads the custom properties for every class that sets them.
      // It sits with the def's other rules, so shorthands still come first.
      const selectors = def.values
        .filter((value) => !direct(value))
        .map((value) => utilitySelector(def, breakpoint, value));
      if (def.arbitrary) selectors.push(utilitySelector(def, breakpoint));
      if (selectors.length > 0) {
        add(
          selectors.join(', '),
          each(def, (property) => [property, `var(--${property}-override, var(--${property}))`]),
        );
      }
    }
    for (const value of def.values) {
      const selector = utilitySelector(def, breakpoint, value);
      if (def.rules) {
        for (const [pattern, declarations] of Object.entries(def.rules(value))) {
          add(pattern.replaceAll('&', selector), declare(declarations));
        }
      } else {
        add(selector, set(def.token ? def.token(value) : value, !direct(value)));
      }
    }
    if (def.arbitrary) {
      add(
        utilitySelector(def, breakpoint),
        set(`var(${utilityProperty(def, breakpoint)})`, def.override !== undefined),
      );
    }
  }
  return result;
}

function declare(declarations: Readonly<Record<string, string>>): string {
  return Object.entries(declarations)
    .map(([property, value]) => `${property}: ${value};`)
    .join(' ');
}

/** The stylesheet for `only` the given definitions, or for every one in the package. */
export async function generateUtilities(only?: PropDef[]): Promise<string> {
  const defs = only ?? (await collectPropDefs());
  const indent = (depth: number) => '  '.repeat(depth);
  const block = (breakpoint: Breakpoint, depth: number) =>
    [...rules(defs, breakpoint)]
      .map(([selector, declarations]) => `${indent(depth)}${selector} { ${declarations} }`)
      .join('\n');

  // Each breakpoint comes after the smaller ones, so with equal specificity the
  // widest matching breakpoint wins.
  const sections = breakpoints.map((breakpoint) =>
    breakpoint === 'initial'
      ? block(breakpoint, 1)
      : [
          `  @media (min-width: ${breakpointWidths[breakpoint]}px) {`,
          block(breakpoint, 2),
          '  }',
        ].join('\n'),
  );

  return [
    '/* Generated by scripts/generate-utilities.ts from the *.props.ts files. Do not edit. */',
    '',
    '@layer ui-sdk, stomme.tokens, stomme.base, stomme.components, stomme.utilities;',
    '',
    '@layer stomme.utilities {',
    sections.join('\n\n'),
    '}',
    '',
  ].join('\n');
}

if (import.meta.main) {
  await writeFile(outFile, await generateUtilities());
  console.log('Generated utilities.css');
}
