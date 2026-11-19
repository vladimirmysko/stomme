/**
 * Emits one CSS file per Radix Colors scale into src/styles/tokens/colors/.
 *
 * Each scale is declared under `:root, .light` and again under `.dark`, so any
 * element with an appearance class re-declares the whole scale and the nearest
 * ancestor wins. Tokens derived from a scale sit in the same blocks for the same
 * reason. See docs/decisions/0004-appearance-without-light-dark.md.
 */
import * as radix from '@radix-ui/colors';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { accentColors, brightColors, getNaturalGray, grayColors } from '../src/colors';

type Scale = Record<string, string>;

const outDir = join(import.meta.dir, '../src/styles/tokens/colors');
const steps = Array.from({ length: 12 }, (_, i) => i + 1);

/**
 * The Radix `gray` scale is published as `--neutral-*`, because `--gray-*` is the
 * theme's gray: whichever of gray/mauve/slate/sage/olive/sand the Theme picked.
 */
const cssName = (scale: string) => (scale === 'gray' ? 'neutral' : scale);

function scale(name: string): Scale {
  const value = (radix as Record<string, Scale | undefined>)[name];
  if (!value) throw new Error(`@radix-ui/colors has no export named "${name}"`);
  return value;
}

function step(source: Scale, key: string): string {
  const value = source[key];
  if (value === undefined) throw new Error(`Missing colour step "${key}"`);
  return value;
}

type Appearance = 'light' | 'dark';

const appearanceSelector: Record<Appearance, string> = { light: ':root, .light', dark: '.dark' };

function scaleDeclarations(color: string, appearance: Appearance, p3: boolean): string[] {
  const source = `${color}${appearance === 'dark' ? 'Dark' : ''}${p3 ? 'P3' : ''}`;
  const solid = scale(source);
  const alpha = scale(`${source}A`);
  const name = cssName(color);
  return [
    ...steps.map((n) => `--${name}-${n}: ${step(solid, `${color}${n}`)};`),
    ...steps.map((n) => `--${name}-a${n}: ${step(alpha, `${color}A${n}`)};`),
  ];
}

/**
 * Tokens components use for specific jobs. They reference the scale, so they are
 * declared next to it in every appearance block to resolve against the right one.
 */
function semanticDeclarations(color: string, appearance: Appearance): string[] {
  const name = cssName(color);
  const bright = brightColors.find((c) => c === color);
  const indicatorStep = bright ? 10 : 9;
  const surface =
    appearance === 'light'
      ? `color-mix(in oklab, var(--${name}-2) 80%, transparent)`
      : `color-mix(in oklab, var(--${name}-a3) 50%, transparent)`;
  return [
    `--${name}-surface: ${surface};`,
    `--${name}-indicator: var(--${name}-${indicatorStep});`,
    `--${name}-track: var(--${name}-${indicatorStep});`,
  ];
}

/** Text on step 9. A bright scale gets step 12 of its natural gray, so it stays in the same hue family. */
function contrastColor(color: string): string {
  const bright = brightColors.find((c) => c === color);
  if (!bright) return 'white';
  const gray = getNaturalGray(bright);
  return step(scale(gray), `${gray}12`);
}

function block(selector: string, declarations: string[]): string {
  return `${selector} {\n${declarations.map((line) => `  ${line}`).join('\n')}\n}`;
}

function p3Block(blocks: string[]): string {
  const body = blocks
    .join('\n\n')
    .split('\n')
    .map((line) => (line ? `    ${line}` : line))
    .join('\n');
  return `@supports (color: color(display-p3 1 1 1)) {\n  @media (color-gamut: p3) {\n${body}\n  }\n}`;
}

function aliasBlock(selector: string, alias: string, target: string): string {
  return block(selector, [
    ...steps.map((n) => `--${alias}-${n}: var(--${target}-${n});`),
    ...steps.map((n) => `--${alias}-a${n}: var(--${target}-a${n});`),
    ...['contrast', 'surface', 'indicator', 'track'].map(
      (t) => `--${alias}-${t}: var(--${target}-${t});`,
    ),
  ]);
}

function colorFile(color: string): string {
  const name = cssName(color);
  const appearances: Appearance[] = ['light', 'dark'];
  const blocks = [
    block(':root', [`--${name}-contrast: ${contrastColor(color)};`]),
    ...appearances.map((a) =>
      block(appearanceSelector[a], [
        ...scaleDeclarations(color, a, false),
        ...semanticDeclarations(color, a),
      ]),
    ),
    // Dark must follow light inside the P3 block too, or `:root` would beat `.dark` on <html>.
    p3Block(
      appearances.map((a) => block(appearanceSelector[a], scaleDeclarations(color, a, true))),
    ),
  ];
  if ((grayColors as readonly string[]).includes(color)) {
    blocks.push(aliasBlock(`[data-gray-color='${color}']`, 'gray', name));
  }
  if ((accentColors as readonly string[]).includes(color)) {
    // The `gray` accent follows the theme's gray, not the raw neutral scale.
    blocks.push(
      aliasBlock(`[data-accent-color='${color}']`, 'accent', color === 'gray' ? 'gray' : name),
    );
  }
  return wrap(blocks.join('\n\n'));
}

function blackWhiteFile(): string {
  const declarations = (p3: boolean) =>
    ['black', 'white'].flatMap((tone) => {
      const source = scale(`${tone}${p3 ? 'P3' : ''}A`);
      return steps.map((n) => `--${tone}-a${n}: ${step(source, `${tone}A${n}`)};`);
    });
  return wrap(
    `${block(':root', declarations(false))}\n\n${p3Block([block(':root', declarations(true))])}`,
  );
}

function wrap(body: string): string {
  const indented = body
    .split('\n')
    .map((line) => (line ? `  ${line}` : line))
    .join('\n');
  return `/* Generated by scripts/generate-colors.ts from @radix-ui/colors. Do not edit. */\n\n@layer stomme.tokens {\n${indented}\n}\n`;
}

const allColors = [...new Set<string>([...grayColors, ...accentColors])];

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });
await Promise.all([
  ...allColors.map((color) => writeFile(join(outDir, `${color}.css`), colorFile(color))),
  writeFile(join(outDir, 'black-white.css'), blackWhiteFile()),
  writeFile(
    join(outDir, 'index.css'),
    `/* Generated by scripts/generate-colors.ts. Do not edit. */\n\n${allColors.map((c) => `@import './${c}.css';`).join('\n')}\n`,
  ),
]);

console.log(`Generated ${allColors.length} colour scales into ${outDir}`);
