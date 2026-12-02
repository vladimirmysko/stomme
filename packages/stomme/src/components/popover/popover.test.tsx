import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { Popover } from '.';
import { Button } from '../button';
import { Theme } from '../theme';

afterEach(cleanup);

function Example(props: {
  root?: Partial<Popover.RootProps>;
  content?: Partial<Popover.ContentProps>;
}) {
  return (
    <Popover.Root {...props.root}>
      <Popover.Trigger render={<Button variant="soft" />}>Comment</Popover.Trigger>
      <Popover.Content {...props.content}>
        <textarea aria-label="Comment" />
        <Popover.Close render={<Button size="1" />}>Done</Popover.Close>
      </Popover.Content>
    </Popover.Root>
  );
}

function popup(): HTMLElement | null {
  return document.querySelector<HTMLElement>('.st-PopoverPopup');
}

describe('Popover', () => {
  it('renders the trigger as the button it is given, and no popover until it opens', () => {
    render(<Example />);
    const trigger = screen.getByRole('button', { name: 'Comment' });
    expect(trigger.className).toContain('st-Button');
    expect(popup()).toBeNull();
  });

  it('opens on a click, and the Close inside closes it', async () => {
    render(<Example />);
    fireEvent.click(screen.getByRole('button', { name: 'Comment' }));
    await waitFor(() => {
      expect(popup()).not.toBeNull();
    });
    fireEvent.click(screen.getByRole('button', { name: 'Done' }));
    await waitFor(() => {
      expect(popup()).toBeNull();
    });
  });

  it('closes on Escape', async () => {
    render(<Example root={{ defaultOpen: true }} />);
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
    await waitFor(() => {
      expect(popup()).toBeNull();
    });
  });

  it('styles the popup at size 2 by default and takes size and the width props', () => {
    const { rerender } = render(<Example root={{ defaultOpen: true }} />);
    expect(popup()?.className).toBe('st-PopperContent st-PopoverPopup st-r-size-2');
    rerender(
      <Example
        root={{ defaultOpen: true }}
        content={{ size: { initial: '1', md: '4' }, width: '360px', className: 'mine' }}
      />,
    );
    const content = popup();
    expect(content?.className).toBe(
      'st-PopperContent st-PopoverPopup st-r-size-1 md:st-r-size-4 st-r-w mine',
    );
    expect(content?.style.getPropertyValue('--st-w')).toBe('360px');
  });

  it('places the popover below the trigger, aligned to its start, as Radix Themes does', () => {
    render(<Example root={{ defaultOpen: true }} />);
    const content = popup();
    expect(content?.getAttribute('data-side')).toBe('bottom');
    expect(content?.getAttribute('data-align')).toBe('start');
    expect(content?.parentElement?.className).toBe('st-PopoverPositioner');
  });

  it('passes side and align to the positioner', () => {
    render(<Example root={{ defaultOpen: true }} content={{ side: 'top', align: 'end' }} />);
    const content = popup();
    expect(content?.getAttribute('data-side')).toBe('top');
    expect(content?.getAttribute('data-align')).toBe('end');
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
    expect(theme?.className).toBe('stomme dark st-PortalTheme st-PopoverTheme');
    expect(theme?.getAttribute('data-accent-color')).toBe('crimson');
  });

  it('opens from a trigger outside the Root through a handle', async () => {
    const handle = Popover.createHandle();
    render(
      <>
        <Popover.Trigger handle={handle}>Elsewhere</Popover.Trigger>
        <Popover.Root handle={handle}>
          <Popover.Content>Handled</Popover.Content>
        </Popover.Root>
      </>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Elsewhere' }));
    await waitFor(() => {
      expect(screen.getByText('Handled').className).toContain('st-PopoverPopup');
    });
  });

  it('passes refs through to the trigger and the popup', () => {
    const triggerRef = React.createRef<HTMLButtonElement>();
    const popupRef = React.createRef<HTMLDivElement>();
    render(
      <Popover.Root defaultOpen>
        <Popover.Trigger ref={triggerRef}>Trigger</Popover.Trigger>
        <Popover.Content ref={popupRef}>Popover</Popover.Content>
      </Popover.Root>,
    );
    expect(triggerRef.current).toBe(screen.getByRole('button', { name: 'Trigger' }));
    expect(popupRef.current).toBe(popup());
  });
});
