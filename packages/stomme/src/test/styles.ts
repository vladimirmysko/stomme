/**
 * Test helper: Stomme's own CSS in the jsdom document, so a test can read
 * computed styles. jsdom resolves cascade layers, `var()` and `calc()` of
 * lengths, which is enough to check how components and utilities combine.
 */
import { bundle } from 'lightningcss';
import { join } from 'node:path';

import { targets } from '../../scripts/css-targets';

const styles = join(import.meta.dirname, '../styles');

// The base tokens (spacing, radius, …) without the colour scales, then every
// component and utility, lowered for the build's targets as dist is: a rule
// that only works unlowered fails here. `bun run test` generates
// utilities.css first.
const css = ['tokens/base.css', 'components.css', 'utilities.css']
  .map((file) => new TextDecoder().decode(bundle({ filename: join(styles, file), targets }).code))
  .join('\n');

/** Adds the stylesheet to the document; the returned function removes it. */
export function addStyles(): () => void {
  const element = document.createElement('style');
  element.textContent = css;
  document.head.append(element);
  return () => {
    element.remove();
  };
}

/** The computed margins of `element`, as `top right bottom left`. */
export function margins(element: Element): string {
  const style = getComputedStyle(element);
  return [style.marginTop, style.marginRight, style.marginBottom, style.marginLeft].join(' ');
}
