import { Glob } from 'bun';
import { bundleAsync, type Targets } from 'lightningcss';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const root = join(import.meta.dir, '..');
const srcDir = join(root, 'src/styles');
const outDir = join(root, 'dist');

/**
 * Oldest browsers the CSS supports: the baseline for `color-mix()`, which the
 * tokens rely on (cascade layers are older). Lightning CSS lowers anything newer,
 * such as nesting.
 */
const targets: Targets = {
  chrome: 111 << 16,
  edge: 111 << 16,
  firefox: 113 << 16,
  safari: (16 << 16) | (2 << 8),
  ios_saf: (16 << 16) | (2 << 8),
};

/** Public CSS entry points, relative to src/styles. Each maps to the same path in dist. */
async function entries(): Promise<string[]> {
  const colors = await Array.fromAsync(new Glob('tokens/colors/*.css').scan(srcDir));
  return [
    'styles.css',
    'tokens.css',
    'components.css',
    'utilities.css',
    'tokens/base.css',
    ...colors.filter((f) => !f.endsWith('index.css')),
  ];
}

export async function buildCss(): Promise<void> {
  const files = await entries();
  await Promise.all(
    files.map(async (file) => {
      const { code } = await bundleAsync({ filename: join(srcDir, file), targets, minify: false });
      const outFile = join(outDir, file);
      await mkdir(dirname(outFile), { recursive: true });
      await writeFile(outFile, code);
    }),
  );
  console.log(`Built ${files.length} CSS files`);
}

if (import.meta.main) {
  await buildCss();
}
