/**
 * Builds the package: colour tokens → JS and types (tsdown) → CSS (Lightning CSS).
 * `--watch` keeps both halves rebuilding.
 */
import { $, Glob } from 'bun';
import { watch } from 'node:fs';
import { readFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { build } from 'tsdown';

import { buildCss } from './build-css';

const root = join(import.meta.dir, '..');
const isWatch = process.argv.includes('--watch');

// In watch mode dist is kept: the docs app may already be reading it.
if (!isWatch) {
  await rm(join(root, 'dist'), { recursive: true, force: true });
}
await $`bun ${join(import.meta.dir, 'generate-colors.ts')}`.cwd(root);
await buildCss();

if (isWatch) {
  const styles = join(root, 'src/styles');
  let pending: ReturnType<typeof setTimeout> | undefined;
  watch(styles, { recursive: true }, (_event, file) => {
    if (!file?.endsWith('.css')) return;
    clearTimeout(pending);
    pending = setTimeout(() => {
      buildCss().catch((error: unknown) => {
        console.error(error);
      });
    }, 50);
  });
  console.log('Watching src/styles for CSS changes');
}

await build({ watch: isWatch });

if (!isWatch) {
  await assertClientDirectives();
}

/** Fails the build if a `'use client'` module lost its directive in dist. */
async function assertClientDirectives(): Promise<void> {
  const directive = /^['"]use client['"];/;
  const missing: string[] = [];
  for await (const file of new Glob('src/**/*.{ts,tsx}').scan(root)) {
    if (file.includes('.test.')) continue;
    if (!directive.test(await readFile(join(root, file), 'utf8'))) continue;
    const output = file.replace(/^src\//, 'dist/').replace(/\.tsx?$/, '.js');
    if (!directive.test(await readFile(join(root, output), 'utf8'))) missing.push(output);
  }
  if (missing.length > 0) {
    throw new Error(`'use client' was dropped from: ${missing.join(', ')}`);
  }
}
