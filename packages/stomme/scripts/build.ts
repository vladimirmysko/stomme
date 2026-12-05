/**
 * Builds the package: generated CSS (colour tokens, utilities) → CSS (Lightning
 * CSS) → JS and types (tsdown). `--watch` keeps everything rebuilding.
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
const generate = async (script: string) => {
  await $`bun ${join(import.meta.dir, script)}`.cwd(root);
};
await generate('generate-colors.ts');
await generate('generate-utilities.ts');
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

  // Utilities come from the *.props.ts files. The generator runs in its own
  // process so it imports fresh modules; its output wakes the CSS watcher above.
  let pendingProps: ReturnType<typeof setTimeout> | undefined;
  watch(join(root, 'src'), { recursive: true }, (_event, file) => {
    if (!file?.endsWith('.props.ts') && !file?.includes('props/')) return;
    clearTimeout(pendingProps);
    pendingProps = setTimeout(() => {
      generate('generate-utilities.ts').catch((error: unknown) => {
        console.error(error);
      });
    }, 50);
  });
}

await build(
  isWatch
    ? { watch: true }
    : {
        // Check the package as npm will see it: exports, files and types.
        publint: { level: 'suggestion', strict: true },
        // Stylesheets are exports too, but have no types to check.
        attw: { profile: 'esm-only', level: 'error', excludeEntrypoints: [/\.css$/] },
      },
);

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
