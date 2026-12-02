import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { HoverCard } from '.';
import { Link } from '../link';
import { Theme } from '../theme';

afterEach(cleanup);

function Example(props: {
  root?: Partial<HoverCard.RootProps>;
  trigger?: Partial<HoverCard.TriggerProps>;
  content?: Partial<HoverCard.ContentProps>;
}) {
  return (
    <HoverCard.Root {...props.root}>
      <HoverCard.Trigger render={<Link href="#profile" />} {...props.trigger}>
        @stomme
      </HoverCard.Trigger>
      <HoverCard.Content {...props.content}>
        <p>A themeable design system.</p>
      </HoverCard.Content>
    </HoverCard.Root>
  );
}

function popup(): HTMLElement | null {
  return document.querySelector<HTMLElement>('.st-HoverCardPopup');
}

describe('HoverCard', () => {
  it('renders the trigger as the link it is given, and no card until it opens', () => {
    render(<Example />);
    const trigger = screen.getByRole('link', { name: '@stomme' });
    expect(trigger.className).toContain('st-Link');
    expect(trigger.getAttribute('href')).toBe('#profile');
    expect(popup()).toBeNull();
  });

  it('opens on hover after Radix Themes’ 200ms delay', async () => {
    render(<Example />);
    const trigger = screen.getByRole('link', { name: '@stomme' });
    fireEvent.mouseEnter(trigger);
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 100));
    });
    expect(popup()).toBeNull();
    await waitFor(() => {
      expect(popup()).not.toBeNull();
    });
  });

  it('opens when the trigger is focused', async () => {
    render(<Example />);
    act(() => {
      screen.getByRole('link', { name: '@stomme' }).focus();
    });
    await waitFor(() => {
      expect(popup()).not.toBeNull();
    });
  });

  it('styles the popup at size 2 by default and takes size and the width props', () => {
    const { rerender } = render(<Example root={{ defaultOpen: true }} />);
    expect(popup()?.className).toBe('st-PopperContent st-HoverCardPopup st-r-size-2');
    rerender(
      <Example
        root={{ defaultOpen: true }}
        content={{ size: { initial: '1', md: '3' }, maxWidth: '300px', className: 'mine' }}
      />,
    );
    const card = popup();
    expect(card?.className).toBe(
      'st-PopperContent st-HoverCardPopup st-r-size-1 md:st-r-size-3 st-r-max-w mine',
    );
    expect(card?.style.getPropertyValue('--st-max-w')).toBe('300px');
  });

  it('places the card below the trigger, aligned to its start, as Radix Themes does', () => {
    render(<Example root={{ defaultOpen: true }} />);
    const card = popup();
    expect(card?.getAttribute('data-side')).toBe('bottom');
    expect(card?.getAttribute('data-align')).toBe('start');
    expect(card?.parentElement?.className).toBe('st-HoverCardPositioner');
  });

  it('passes side and align to the positioner', () => {
    render(<Example root={{ defaultOpen: true }} content={{ side: 'top', align: 'center' }} />);
    const card = popup();
    expect(card?.getAttribute('data-side')).toBe('top');
    expect(card?.getAttribute('data-align')).toBe('center');
  });

  it('carries the Theme it was rendered in into the portal', () => {
    render(
      <Theme accentColor="crimson">
        <Theme appearance="dark">
          <Example root={{ defaultOpen: true }} />
        </Theme>
      </Theme>,
    );
    const theme = popup()?.closest('.stomme');
    expect(theme?.className).toBe('stomme dark st-PortalTheme st-HoverCardTheme');
    expect(theme?.getAttribute('data-accent-color')).toBe('crimson');
  });

  it('opens from a trigger outside the Root through a handle', async () => {
    const handle = HoverCard.createHandle();
    render(
      <>
        <HoverCard.Trigger handle={handle} href="#elsewhere">
          Elsewhere
        </HoverCard.Trigger>
        <HoverCard.Root handle={handle}>
          <HoverCard.Content>Handled</HoverCard.Content>
        </HoverCard.Root>
      </>,
    );
    act(() => {
      screen.getByRole('link', { name: 'Elsewhere' }).focus();
    });
    await waitFor(() => {
      expect(screen.getByText('Handled').className).toContain('st-HoverCardPopup');
    });
  });

  it('passes refs through to the trigger and the popup', () => {
    const triggerRef = React.createRef<HTMLAnchorElement>();
    const popupRef = React.createRef<HTMLDivElement>();
    render(
      <HoverCard.Root defaultOpen>
        <HoverCard.Trigger ref={triggerRef} href="#">
          Trigger
        </HoverCard.Trigger>
        <HoverCard.Content ref={popupRef}>Card</HoverCard.Content>
      </HoverCard.Root>,
    );
    expect(triggerRef.current).toBe(screen.getByRole('link', { name: 'Trigger' }));
    expect(popupRef.current).toBe(popup());
  });
});
