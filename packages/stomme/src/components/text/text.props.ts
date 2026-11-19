import { sizePropDef, type TextSize } from '../../props/typography.props';
import type { PropDef } from '../../props/prop-def';

export const textPropDefs: { size: PropDef<TextSize, false> } = {
  /** Font size, line height and letter spacing from the type scale. */
  size: sizePropDef('.st-Text', (size) => ({
    'font-size': `var(--font-size-${size})`,
    '--line-height': `var(--line-height-${size})`,
    '--letter-spacing': `var(--letter-spacing-${size})`,
  })),
};
