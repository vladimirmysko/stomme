import { sizePropDef, type TextSize } from '../../props/typography.props';
import type { PropDef } from '../../props/prop-def';

export const kbdVariants = ['classic', 'soft'] as const;
export type KbdVariant = (typeof kbdVariants)[number];

export const kbdPropDefs: { size: PropDef<TextSize, false> } = {
  /** The type scale at 80%, so a key sits comfortably in text of that size. */
  size: sizePropDef('.st-Kbd', (size) => ({
    'font-size': `calc(var(--font-size-${size}) * 0.8)`,
    '--letter-spacing': `var(--letter-spacing-${size})`,
  })),
};

export const kbdDefaults: { variant: KbdVariant } = { variant: 'classic' };
