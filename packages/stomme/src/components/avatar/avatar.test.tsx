import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

import { PersonIcon } from '../../icons';
import { addStyles } from '../../test/styles';
import { Avatar } from './avatar';
import { avatarPropDefs, avatarSizes } from './avatar.props';

/*
 * jsdom loads no images. Base UI preloads through `window.Image`; this one
 * settles when the test says so, as `load` or `error`.
 */
class FakeImage {
  static last: FakeImage | undefined;
  onload: (() => void) | null = null;
  onerror: (() => void) | null = null;
  complete = false;
  naturalWidth = 0;
  src = '';
  srcset = '';
  sizes = '';
  crossOrigin: string | null = null;
  referrerPolicy = '';
  constructor() {
    FakeImage.last = this;
  }
  static settle(outcome: 'load' | 'error') {
    act(() => {
      if (outcome === 'load') FakeImage.last?.onload?.();
      else FakeImage.last?.onerror?.();
    });
  }
}

const RealImage = window.Image;
beforeAll(() => {
  window.Image = FakeImage as unknown as typeof window.Image;
});
afterAll(() => {
  window.Image = RealImage;
});
afterEach(cleanup);

const src = 'https://example.com/ada.png';

describe('Avatar', () => {
  it('shows the fallback when there is no image, as a soft size 3 span', () => {
    const { container } = render(<Avatar fallback="A" />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.tagName).toBe('SPAN');
    expect(root.className).toBe('st-Avatar st-variant-soft st-r-size-3');
    const fallback = screen.getByText('A');
    expect(fallback.className).toBe('st-AvatarFallback st-one-letter');
    expect(container.querySelector('img')).toBeNull();
  });

  it('sizes one and two letters, and counts an emoji as one', () => {
    render(
      <>
        <Avatar fallback="AB" />
        <Avatar fallback="ABC" />
        <Avatar fallback="👍" />
      </>,
    );
    expect(screen.getByText('AB').className).toBe('st-AvatarFallback st-two-letters');
    expect(screen.getByText('ABC').className).toBe('st-AvatarFallback');
    expect(screen.getByText('👍').className).toBe('st-AvatarFallback st-one-letter');
  });

  it('maps size, variant, colour, contrast, radius, margins and className', () => {
    const { container } = render(
      <Avatar
        fallback="A"
        size={{ initial: '2', md: '6' }}
        variant="solid"
        color="crimson"
        highContrast
        radius="full"
        mr="2"
        className="mine"
      />,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).toBe(
      'st-Avatar st-variant-solid st-high-contrast st-r-size-2 md:st-r-size-6 st-r-mr-2 mine',
    );
    expect(root.dataset.accentColor).toBe('crimson');
    expect(root.dataset.radius).toBe('full');
  });

  it('keeps the fallback empty while the image loads, then shows the image', () => {
    const onLoadingStatusChange = vi.fn();
    const { container } = render(
      <Avatar src={src} alt="Ada" fallback="A" onLoadingStatusChange={onLoadingStatusChange} />,
    );
    expect(FakeImage.last?.src).toBe(src);
    const placeholder = container.querySelector('.st-AvatarFallback');
    expect(placeholder?.textContent).toBe('');
    expect(container.querySelector('img')).toBeNull();

    FakeImage.settle('load');
    const image = screen.getByRole('img', { name: 'Ada' });
    expect(image.className).toBe('st-AvatarImage');
    expect(image.getAttribute('src')).toBe(src);
    expect(container.querySelector('.st-AvatarFallback')).toBeNull();
    expect(onLoadingStatusChange.mock.calls).toEqual([['loading'], ['loaded']]);
  });

  it('shows the fallback when the image fails', () => {
    const { container } = render(<Avatar src={src} alt="Ada" fallback="A" />);
    FakeImage.settle('error');
    expect(screen.getByText('A').className).toBe('st-AvatarFallback st-one-letter');
    expect(container.querySelector('img')).toBeNull();
  });

  it('loads a lazy image in place, hidden until it has loaded', () => {
    const { container } = render(<Avatar src={src} alt="Ada" loading="lazy" fallback="A" />);
    const image = screen.getByRole('img', { hidden: true });
    expect(image.getAttribute('loading')).toBe('lazy');
    expect(image.getAttribute('aria-hidden')).toBe('true');
    expect(container.querySelector('.st-AvatarFallback')?.textContent).toBe('');

    fireEvent.load(image);
    expect(image.hasAttribute('aria-hidden')).toBe(false);
    expect(container.querySelector('.st-AvatarFallback')).toBeNull();
  });

  it('shows the fallback beside a lazy image that fails', () => {
    const { container } = render(<Avatar src={src} alt="Ada" loading="lazy" fallback="A" />);
    fireEvent.error(screen.getByRole('img', { hidden: true }));
    expect(screen.getByText('A')).toBeDefined();
    expect(container.querySelector('img')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('gives ref, render and other props to the root', () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(
      <Avatar
        fallback={<PersonIcon />}
        ref={ref}
        render={<a href="/profile" />}
        aria-label="Your profile"
        id="me"
      />,
    );
    const link = screen.getByRole('link', { name: 'Your profile' });
    expect(link.className).toBe('st-Avatar st-variant-soft st-r-size-3');
    expect(link.id).toBe('me');
    expect(ref.current).toBe(link);
    expect(link.querySelector('.st-AvatarFallback > svg')).not.toBeNull();
  });
});

describe('Avatar sizes', () => {
  let removeStyles: () => void;
  beforeAll(() => {
    removeStyles = addStyles();
  });
  afterAll(() => {
    removeStyles();
  });

  it('are Radix Themes’ sizes, all following the scaling', () => {
    expect(
      avatarSizes.map((size) => avatarPropDefs.size.rules?.(size)['&']?.['--avatar-size']),
    ).toEqual([
      'var(--space-5)',
      'var(--space-6)',
      'var(--space-7)',
      'var(--space-8)',
      'var(--space-9)',
      'calc(80px * var(--scaling))',
      'calc(96px * var(--scaling))',
      'calc(128px * var(--scaling))',
      'calc(160px * var(--scaling))',
    ]);
  });

  it('set the two-letter font size at every size, so a responsive size never keeps a stale one', () => {
    for (const size of avatarSizes) {
      expect(
        avatarPropDefs.size.rules?.(size)['&']?.['--avatar-fallback-two-letters-font-size'],
      ).toMatch(/^var\(--font-size-\d\)$/);
    }
  });

  it('lay out the root at its size', () => {
    const { container } = render(
      <div className="stomme">
        <Avatar fallback="A" size="4" />
      </div>,
    );
    const root = container.querySelector('.st-Avatar') as HTMLElement;
    expect(getComputedStyle(root).width).toBe('48px');
    expect(getComputedStyle(root).height).toBe('48px');
  });
});
