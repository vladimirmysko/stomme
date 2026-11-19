import { sizePropDef, type TextSize } from '../../props/typography.props';
import type { PropDef } from '../../props/prop-def';

export const codeVariants = ['solid', 'soft', 'outline', 'ghost'] as const;
export type CodeVariant = (typeof codeVariants)[number];

export const codePropDefs: { size: PropDef<TextSize, false> } = {
  /** The type scale, with the font shrunk by `--code-variant-font-size-adjust`. */
  size: sizePropDef('.st-Code', (size) => ({
    'font-size': `calc(var(--font-size-${size}) * var(--code-variant-font-size-adjust))`,
    'line-height': `var(--line-height-${size})`,
    '--letter-spacing': `var(--letter-spacing-${size})`,
  })),
};

export const codeDefaults: { variant: CodeVariant } = { variant: 'soft' };
