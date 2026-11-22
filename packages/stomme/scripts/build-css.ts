import { Glob } from 'bun';
import { bundleAsync } from 'lightningcss';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

import { targets } from './css-targets';

const root = join(import.meta.dir, '..');
const srcDir = join(root, 'src/styles');
const outDir = join(root, 'dist');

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
