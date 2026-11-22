import type { Targets } from 'lightningcss';

/**
 * Oldest browsers the CSS supports: the baseline for `color-mix()`, which the
 * tokens rely on (cascade layers are older). Lightning CSS lowers anything newer,
 * such as nesting. The tests bundle with the same targets, so they see the CSS
 * we ship, lowerings included.
 */
export const targets: Targets = {
  chrome: 111 << 16,
  edge: 111 << 16,
  firefox: 113 << 16,
  safari: (16 << 16) | (2 << 8),
  ios_saf: (16 << 16) | (2 << 8),
};
