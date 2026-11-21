import type { PropDef } from '../../props/prop-def';

export const avatarSizes = ['1', '2', '3', '4', '5', '6', '7', '8', '9'] as const;
export type AvatarSize = (typeof avatarSizes)[number];

export const avatarVariants = ['solid', 'soft'] as const;
export type AvatarVariant = (typeof avatarVariants)[number];

interface AvatarSizeStyle {
  size: string;
  /** Font size steps of a one- and a two-letter fallback. */
  oneLetter: string;
  twoLetters: string;
  radius: string;
  letterSpacing: string;
}

/**
 * Radix Themes' Avatar sizes. Two departures, see
 * docs/decisions/0016-avatar.md: sizes 6 to 9 follow `--scaling` like the
 * others, and every size sets the two-letter font size (Radix leaves it out
 * from size 5 up, so a responsive size kept the smaller size's value).
 */
const sizeStyles: Record<AvatarSize, AvatarSizeStyle> = {
  '1': { size: 'var(--space-5)', oneLetter: '2', twoLetters: '1', radius: '2', letterSpacing: '1' },
  '2': { size: 'var(--space-6)', oneLetter: '3', twoLetters: '2', radius: '2', letterSpacing: '2' },
  '3': { size: 'var(--space-7)', oneLetter: '4', twoLetters: '3', radius: '3', letterSpacing: '3' },
  '4': { size: 'var(--space-8)', oneLetter: '5', twoLetters: '4', radius: '3', letterSpacing: '4' },
  '5': { size: 'var(--space-9)', oneLetter: '6', twoLetters: '6', radius: '4', letterSpacing: '6' },
  '6': {
    size: 'calc(80px * var(--scaling))',
    oneLetter: '7',
    twoLetters: '7',
    radius: '5',
    letterSpacing: '7',
  },
  '7': {
    size: 'calc(96px * var(--scaling))',
    oneLetter: '7',
    twoLetters: '7',
    radius: '5',
    letterSpacing: '7',
  },
  '8': {
    size: 'calc(128px * var(--scaling))',
    oneLetter: '8',
    twoLetters: '8',
    radius: '6',
    letterSpacing: '8',
  },
  '9': {
    size: 'calc(160px * var(--scaling))',
    oneLetter: '9',
    twoLetters: '9',
    radius: '6',
    letterSpacing: '9',
  },
};

export const avatarPropDefs: { size: PropDef<AvatarSize, false> } = {
  /** 24px to 160px at 100% scaling. */
  size: {
    className: 'size',
    properties: [],
    values: avatarSizes,
    arbitrary: false,
    scope: '.st-Avatar',
    rules: (size) => {
      const style = sizeStyles[size];
      return {
        '&': {
          '--avatar-size': style.size,
          '--avatar-fallback-one-letter-font-size': `var(--font-size-${style.oneLetter})`,
          '--avatar-fallback-two-letters-font-size': `var(--font-size-${style.twoLetters})`,
          'border-radius': `max(var(--radius-${style.radius}), var(--radius-full))`,
          'letter-spacing': `var(--letter-spacing-${style.letterSpacing})`,
        },
      };
    },
  },
};

export const avatarDefaults: { size: AvatarSize; variant: AvatarVariant } = {
  size: '3',
  variant: 'soft',
};
