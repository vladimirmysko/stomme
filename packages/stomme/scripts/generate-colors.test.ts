import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { accentColors, grayColors } from '../src/colors';

// `bun run test` regenerates these first.
const dir = join(import.meta.dirname, '../src/styles/tokens/colors');
const read = (file: string) => readFileSync(join(dir, file), 'utf8');

describe('generated colour tokens', () => {
  it('has a file for every accent and gray', () => {
    const files = readdirSync(dir);
    for (const color of [...accentColors, ...grayColors]) {
      expect(files).toContain(`${color}.css`);
    }
  });

  // Bundlers such as Next's Lightning CSS polyfill light-dark() with variables
  // resolved at :root, which breaks nested themes. See ADR 0004.
  it('never uses light-dark()', () => {
    for (const file of readdirSync(dir)) {
      expect(read(file)).not.toContain('light-dark(');
    }
  });

  it('declares dark after light inside the P3 block', () => {
    const p3 = read('indigo.css').split('@media (color-gamut: p3)')[1] ?? '';
    expect(p3.indexOf(':root, .light')).toBeGreaterThan(-1);
    expect(p3.indexOf('.dark')).toBeGreaterThan(p3.indexOf(':root, .light'));
  });

  it('maps the theme gray and the gray accent', () => {
    expect(read('slate.css')).toContain("[data-gray-color='slate']");
    expect(read('gray.css')).toContain('--gray-1: var(--neutral-1);');
    expect(read('gray.css')).toContain('--accent-1: var(--gray-1);');
  });
});
