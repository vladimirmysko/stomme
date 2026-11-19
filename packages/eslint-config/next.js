import nextVitals from 'eslint-config-next/core-web-vitals';
import tseslint from 'typescript-eslint';

import base from './base.js';

// Next's preset goes first: it sets its own parser, and the typescript-eslint
// parser from the base config has to win for type-aware rules to work.
export default tseslint.config(...nextVitals, ...base, {
  ignores: ['next-env.d.ts'],
});
