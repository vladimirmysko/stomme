import { defineConfig, type UserConfig } from 'tsdown';

const config: UserConfig = defineConfig({
  // `@vladimirmysko/stomme/icons` is its own entry, so the main barrel stays small as icons are added.
  entry: ['src/index.ts', 'src/icons/index.ts'],
  // One output file per source file, so each module keeps its own
  // `'use client'` directive and server components can import the rest.
  // Rolldown warns that directives may be lost when bundling; in unbundle mode
  // they are not, and scripts/build.ts verifies that on every build.
  unbundle: true,
  suppressWarnings: [/MODULE_LEVEL_DIRECTIVE/],
  format: 'esm',
  platform: 'neutral',
  dts: true,
  sourcemap: true,
  // scripts/build.ts owns the dist folder; CSS lands there too.
  clean: false,
  css: false,
});

export default config;
