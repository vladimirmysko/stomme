import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { breakpoints } from '../src/props/breakpoints';
import { collectPropDefs, utilitySelector } from './generate-utilities';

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
      '.st-r-mx--2 { margin-left: calc(-1 * var(--space-2)); margin-right: calc(-1 * var(--space-2)); }',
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
