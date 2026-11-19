import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { breakpoints } from '../src/props/breakpoints';
import type { PropDef } from '../src/props/prop-def';
import { collectPropDefs, generateUtilities, utilitySelector } from './generate-utilities';

// `bun run test` regenerates this first.
const css = readFileSync(join(import.meta.dirname, '../src/styles/utilities.css'), 'utf8');

describe('generated utilities', () => {
  it('has a rule for every value of every prop at every breakpoint', async () => {
    const defs = await collectPropDefs();
    expect(defs.length).toBeGreaterThan(40);
    for (const def of defs) {
      for (const breakpoint of breakpoints) {
        for (const value of def.values) {
          const selector = utilitySelector(def, breakpoint, value);
          const patterns = def.rules ? Object.keys(def.rules(value)) : ['&'];
          for (const pattern of patterns) {
            expect(css).toContain(`${pattern.replaceAll('&', selector)} {`);
          }
        }
        if (def.arbitrary) {
          expect(css).toContain(`${utilitySelector(def, breakpoint)} {`);
        }
      }
    }
  });

  it('maps tokens and arbitrary values to CSS', () => {
    expect(css).toContain('.st-r-p-3 { padding: var(--space-3); }');
    expect(css).toContain(
      '.st-r-mx--2 { --margin-left: calc(-1 * var(--space-2)); --margin-right: calc(-1 * var(--space-2)); }',
    );
    expect(css).toContain('.st-r-gtc-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }');
    expect(css).toContain('.md\\:st-r-w { width: var(--st-w-md); }');
    expect(css).toContain('.st-Container:where(.st-r-display-initial) { display: flex; }');
  });

  it('writes the rules of definitions that set different values or pseudo-elements', () => {
    expect(css).toContain(
      '.st-Text:where(.st-r-size-2) { font-size: var(--font-size-2); --line-height: var(--line-height-2); --letter-spacing: var(--letter-spacing-2); }',
    );
    expect(css).toContain('.md\\:st-r-tw-pretty { white-space: normal; text-wrap: pretty; }');
    expect(css).toMatch(/\.st-r-lt-start::before \{ content: ''; display: table; margin-bottom: /);
    expect(css).toContain('.st-r-lt-start::after { content: none; }');
  });

  it('puts breakpoints after the base rules, smallest first', () => {
    const positions = ['.st-r-p-3 {', '520px', '768px', '1024px', '1280px', '1640px'].map((s) =>
      css.indexOf(s),
    );
    expect(positions.every((p) => p >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });

  it('orders shorthands before longhands', () => {
    expect(css.indexOf('.st-r-p-3 {')).toBeLessThan(css.indexOf('.st-r-px-3 {'));
    expect(css.indexOf('.st-r-px-3 {')).toBeLessThan(css.indexOf('.st-r-pl-3 {'));
    expect(css.indexOf('.st-r-inset-3 {')).toBeLessThan(css.indexOf('.st-r-top-3 {'));
    expect(css.indexOf('.st-r-m-3 {')).toBeLessThan(css.indexOf('.st-r-mt-3 {'));
  });
});

describe('overridable definitions', () => {
  it('set margins through custom properties that one rule per prop reads', () => {
    const steps = ['-9', '-8', '-7', '-6', '-5', '-4', '-3', '-2', '-1', '0', '1', '2']
      .concat(['3', '4', '5', '6', '7', '8', '9'])
      .map((value) => `.md\\:st-r-mt-${value}`);
    expect(css).toContain(
      `${[...steps, '.md\\:st-r-mt'].join(', ')} { margin-top: var(--margin-top-override, var(--margin-top)); }`,
    );
    expect(css).toContain('.md\\:st-r-mt-2 { --margin-top: var(--space-2); }');
    expect(css).toContain('.md\\:st-r-mt { --margin-top: var(--st-mt-md); }');
    expect(css).toContain('.st-r-my-0 { --margin-top: 0px; --margin-bottom: 0px; }');
  });

  it('set auto directly, outside the overrides', () => {
    expect(css).toContain(
      '.st-r-m-auto { margin-top: auto; margin-right: auto; margin-bottom: auto; margin-left: auto; }',
    );
    expect(css).not.toMatch(/st-r-m-auto[,]/);
    expect(css).not.toContain('--margin-top: auto');
  });

  it("keep each prop's rules together, so longhands still follow shorthands", async () => {
    const def = (className: string, properties: string[]): PropDef => ({
      className,
      properties,
      values: ['auto', '1'],
      arbitrary: true,
      override: { direct: ['auto'] },
    });
    const generated = await generateUtilities([
      def('a', ['margin-top', 'margin-bottom']),
      def('b', ['margin-top']),
    ]);
    const lines = generated
      .split('\n')
      .slice(5, 12)
      .map((line) => line.trim());
    expect(lines).toEqual([
      '.st-r-a-1, .st-r-a { margin-top: var(--margin-top-override, var(--margin-top)); margin-bottom: var(--margin-bottom-override, var(--margin-bottom)); }',
      '.st-r-a-auto { margin-top: auto; margin-bottom: auto; }',
      '.st-r-a-1 { --margin-top: 1; --margin-bottom: 1; }',
      '.st-r-a { --margin-top: var(--st-a); --margin-bottom: var(--st-a); }',
      '.st-r-b-1, .st-r-b { margin-top: var(--margin-top-override, var(--margin-top)); }',
      '.st-r-b-auto { margin-top: auto; }',
      '.st-r-b-1 { --margin-top: 1; }',
    ]);
  });

  it("can't have rules as well", async () => {
    await expect(
      generateUtilities([
        {
          className: 'x',
          properties: ['margin-top'],
          values: ['1'],
          arbitrary: false,
          override: { direct: [] },
          rules: () => ({ '&': { color: 'red' } }),
        },
      ]),
    ).rejects.toThrow('override and rules');
  });
});
