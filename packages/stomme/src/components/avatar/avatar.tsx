'use client';

import { Avatar as BaseUIAvatar, type ImageLoadingStatus } from '@base-ui/react/avatar';
import * as React from 'react';

import type { AccentColor } from '../../colors';
import { classNames } from '../../helpers/class-names';
import { mergeClassName, mergeStyle } from '../../helpers/state-props';
import type { Responsive } from '../../props/breakpoints';
import { extractProps } from '../../props/extract-props';
import { marginPropDefs, type MarginProps } from '../../props/margin.props';
import type { ThemeRadius } from '../theme/theme.props';
import {
  avatarDefaults,
  avatarPropDefs,
  type AvatarSize,
  type AvatarVariant,
} from './avatar.props';

const propDefs = { ...avatarPropDefs, ...marginPropDefs };

/** The `img` attributes Avatar passes to its image; everything else goes to the root. */
type AvatarImageProps = Pick<
  React.ComponentProps<'img'>,
  | 'src'
  | 'srcSet'
  | 'sizes'
  | 'alt'
  | 'crossOrigin'
  | 'referrerPolicy'
  | 'decoding'
  | 'fetchPriority'
> & {
  /**
   * `lazy` loads the image in place, when it nears the viewport, instead of
   * preloading it. It stays hidden until it has loaded.
   */
  loading?: 'eager' | 'lazy' | undefined;
};

type AvatarOwnProps = MarginProps &
  AvatarImageProps & {
    /** `1` to `9`, responsive: 24px to 160px. `3` (40px) by default. */
    size?: Responsive<AvatarSize> | undefined;
    /** How the fallback is filled: `soft` (a tint, the default) or `solid`. */
    variant?: AvatarVariant | undefined;
    /** An accent colour for this avatar only. */
    color?: AccentColor | undefined;
    /** Darker fallback text and fills, for more contrast with the background. */
    highContrast?: boolean | undefined;
    /** Corner radius for this avatar only; defaults to the Theme's. */
    radius?: ThemeRadius | undefined;
    /**
     * Shown when there is no image or it fails to load: initials (one or two
     * letters are sized to fit) or an icon.
     */
    fallback: React.ReactNode;
    /** Called as the image goes from `loading` to `loaded` or `error`. */
    onLoadingStatusChange?: ((status: ImageLoadingStatus) => void) | undefined;
  };

export interface AvatarProps
  extends Omit<BaseUIAvatar.Root.Props, keyof AvatarOwnProps | 'children'>, AvatarOwnProps {}

/**
 * An image of a person or a thing, with initials or an icon in its place when
 * there is no image. Built on Base UI's Avatar. `ref`, `render` and every
 * other prop go to the root, a `span`; the image attributes (`src`, `alt`, …)
 * go to the `img`.
 */
export function Avatar(props: AvatarProps): React.ReactElement {
  const {
    className,
    style,
    size = avatarDefaults.size,
    variant = avatarDefaults.variant,
    color,
    highContrast,
    radius,
    fallback,
    onLoadingStatusChange,
    src,
    srcSet,
    sizes,
    alt,
    crossOrigin,
    referrerPolicy,
    loading,
    decoding,
    fetchPriority,
    ...rest
  } = props;
  // As in Radix: the fallback stays empty (a coloured placeholder) until the
  // image has failed, so initials don't flash while it loads.
  const [status, setStatus] = React.useState<ImageLoadingStatus>('idle');
  const own = extractProps(
    {
      ...rest,
      size,
      className: undefined,
      style: undefined,
      'data-accent-color': color,
      'data-radius': radius,
    },
    propDefs,
    classNames('st-Avatar', `st-variant-${variant}`, highContrast && 'st-high-contrast'),
  );
  // Code points, so an emoji counts as one letter.
  const letters = typeof fallback === 'string' ? Array.from(fallback).length : 0;

  return (
    <BaseUIAvatar.Root
      {...own}
      className={mergeClassName(own.className, className)}
      style={mergeStyle(own.style, style)}
    >
      <BaseUIAvatar.Fallback
        className={classNames(
          'st-AvatarFallback',
          letters === 1 && 'st-one-letter',
          letters === 2 && 'st-two-letters',
        )}
      >
        {status === 'error' ? fallback : null}
      </BaseUIAvatar.Fallback>
      <BaseUIAvatar.Image
        className="st-AvatarImage"
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        crossOrigin={crossOrigin}
        referrerPolicy={referrerPolicy}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        // A preloaded image ignores `loading`, so a lazy one loads in place.
        keepMounted={loading === 'lazy'}
        onLoadingStatusChange={(next) => {
          setStatus(next);
          onLoadingStatusChange?.(next);
        }}
      />
    </BaseUIAvatar.Root>
  );
}
