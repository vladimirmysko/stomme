import { sizePropDef, type TextSize } from '../../props/typography.props';
import type { PropDef } from '../../props/prop-def';

export const headingPropDefs: { size: PropDef<TextSize, false> } = {
  /** The type scale with tighter line heights; `--heading-*` tokens tune it. */
  size: sizePropDef('.st-Heading', (size) => ({
    'font-size': `calc(var(--font-size-${size}) * var(--heading-font-size-adjust))`,
    '--line-height': `var(--heading-line-height-${size})`,
    'letter-spacing': `calc(var(--letter-spacing-${size}) + var(--heading-letter-spacing))`,
  })),
};

export const headingDefaults: { size: TextSize } = { size: '6' };
