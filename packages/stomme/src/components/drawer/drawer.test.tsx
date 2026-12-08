import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { Drawer } from '.';
import { Button } from '../button';
import { Theme } from '../theme';

afterEach(cleanup);

function Example(props: {
  root?: Partial<Drawer.RootProps>;
  content?: Partial<Drawer.ContentProps>;
}) {
  return (
    <Drawer.Root {...props.root}>
      <Drawer.Trigger render={<Button />}>Open drawer</Drawer.Trigger>
      <Drawer.Content {...props.content}>
        <Drawer.Title>Notifications</Drawer.Title>
        <Drawer.Description>You are all caught up.</Drawer.Description>
        <input aria-label="Name" />
        <Drawer.Close render={<Button variant="soft" color="gray" />}>Close</Drawer.Close>
      </Drawer.Content>
    </Drawer.Root>
  );
}

function open(): HTMLElement {
  fireEvent.click(screen.getByRole('button', { name: 'Open drawer' }));
  return screen.getByRole('dialog');
}

async function pressOutside() {
  await act(async () => {
    fireEvent.pointerDown(document.body);
    fireEvent.mouseDown(document.body);
    fireEvent.click(document.body);
    await Promise.resolve();
  });
}

describe('Drawer', () => {
  it('renders nothing until the trigger is pressed', () => {
    render(<Example />);
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.getByRole('button', { name: 'Open drawer' }).className).toContain('st-Button');
  });

  it('opens a drawer named and described by its title and description', () => {
    render(<Example />);
    const drawer = open();
    expect(screen.getByRole('dialog', { name: 'Notifications' })).toBe(drawer);
    expect(screen.getByRole('dialog', { description: 'You are all caught up.' })).toBe(drawer);
  });

  it('styles the popup and the elements around it, a bottom sheet by default', () => {
    render(<Example content={{ size: { initial: '1', md: '4' }, maxWidth: '450px' }} />);
    const drawer = open();
    expect(drawer.className).toBe(
      'st-DrawerPopup st-swipe-down st-r-size-1 md:st-r-size-4 st-r-max-w',
    );
    expect(drawer.style.getPropertyValue('--st-max-w')).toBe('450px');
    const content = drawer.firstElementChild;
    expect(content?.className).toBe('st-DrawerContent');
    expect(content?.textContent).toContain('Notifications');
    const viewport = drawer.parentElement;
    expect(viewport?.className).toBe('st-DrawerViewport st-swipe-down');
    expect(viewport?.previousElementSibling?.className).toBe('st-DrawerBackdrop');
  });

  it('defaults to size 3', () => {
    render(<Example />);
    expect(open().className).toBe('st-DrawerPopup st-swipe-down st-r-size-3');
  });

  it.each(['up', 'left', 'right'] as const)('sits on the edge swipeDirection=%s names', (dir) => {
    render(<Example root={{ swipeDirection: dir }} />);
    const drawer = open();
    expect(drawer.className).toContain(`st-swipe-${dir}`);
    expect(drawer.parentElement?.className).toBe(`st-DrawerViewport st-swipe-${dir}`);
  });

  it('marks a drawer with snap points', () => {
    render(<Example root={{ snapPoints: ['148px', 1] }} />);
    expect(open().className).toContain('st-has-snap-points');
  });

  it('carries the Theme it was rendered in into the portal', () => {
    render(
      <Theme accentColor="crimson">
        <Theme appearance="dark">
          <Example />
        </Theme>
      </Theme>,
    );
    const theme = open().closest('.stomme');
    expect(theme?.className).toBe('stomme dark st-PortalTheme st-DrawerTheme');
    expect(theme?.getAttribute('data-accent-color')).toBe('crimson');
  });

  it('renders the title as a size 5 heading and the description as size 3 text', () => {
    render(<Example />);
    open();
    expect(screen.getByRole('heading', { name: 'Notifications', level: 2 }).className).toBe(
      'st-Heading st-DrawerTitle st-r-size-5 st-r-lt-start st-r-mb-3',
    );
    expect(screen.getByText('You are all caught up.').className).toBe(
      'st-Text st-DrawerDescription st-r-size-3',
    );
  });

  it('focuses the drawer itself when it opens, or what initialFocus names', async () => {
    render(<Example />);
    const drawer = open();
    await waitFor(() => {
      expect(document.activeElement).toBe(drawer);
    });
    cleanup();
    const input = React.createRef<HTMLInputElement>();
    render(
      <Drawer.Root defaultOpen>
        <Drawer.Content initialFocus={input}>
          <Drawer.Title>Title</Drawer.Title>
          <input ref={input} aria-label="Name" />
        </Drawer.Content>
      </Drawer.Root>,
    );
    await waitFor(() => {
      expect(document.activeElement).toBe(input.current);
    });
  });

  it('closes on Close', async () => {
    render(<Example />);
    open();
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull();
    });
  });

  it('closes on Esc', async () => {
    render(<Example />);
    open();
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull();
    });
  });

  it('closes on a press outside, unless pointer dismissal is disabled', async () => {
    render(<Example />);
    open();
    await pressOutside();
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull();
    });
    cleanup();
    render(<Example root={{ disablePointerDismissal: true }} />);
    open();
    await pressOutside();
    expect(screen.queryByRole('dialog')).not.toBeNull();
  });

  it.each([false, 'trap-focus'] as const)(
    'leaves the page usable when modal is %s: no backdrop, presses go through',
    (modal) => {
      render(<Example root={{ modal }} />);
      const viewport = open().parentElement;
      expect(viewport?.className).toBe('st-DrawerViewport st-swipe-down st-non-modal');
      expect(document.querySelector('.st-DrawerBackdrop')).toBeNull();
    },
  );

  it('opens from a trigger outside the Root through a handle', () => {
    const handle = Drawer.createHandle();
    render(
      <>
        <Drawer.Trigger handle={handle}>Open elsewhere</Drawer.Trigger>
        <Drawer.Root handle={handle}>
          <Drawer.Content>
            <Drawer.Title>Handled</Drawer.Title>
          </Drawer.Content>
        </Drawer.Root>
      </>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Open elsewhere' }));
    expect(screen.getByRole('dialog', { name: 'Handled' })).not.toBeNull();
  });

  it('puts a SwipeArea on the edge the drawer comes from', () => {
    render(
      <Drawer.Root swipeDirection="right">
        <Drawer.SwipeArea data-testid="area" className="extra" />
        <Drawer.Content>
          <Drawer.Title>Title</Drawer.Title>
        </Drawer.Content>
      </Drawer.Root>,
    );
    expect(screen.getByTestId('area').className).toBe('st-DrawerSwipeArea st-swipe-right extra');
  });

  it('styles the indent parts, active while a drawer in the Provider is open', async () => {
    render(
      <Drawer.Provider>
        <Drawer.IndentBackground data-testid="background" />
        <Drawer.Indent data-testid="indent">
          <Example />
        </Drawer.Indent>
      </Drawer.Provider>,
    );
    expect(screen.getByTestId('background').className).toBe('st-DrawerIndentBackground');
    const indent = screen.getByTestId('indent');
    expect(indent.className).toBe('st-DrawerIndent');
    expect(indent.hasAttribute('data-active')).toBe(false);
    open();
    await waitFor(() => {
      expect(indent.hasAttribute('data-active')).toBe(true);
    });
  });

  it('renders inside a VirtualKeyboardProvider within the Root', () => {
    render(
      <Drawer.Root defaultOpen>
        <Drawer.VirtualKeyboardProvider>
          <Drawer.Content>
            <Drawer.Title>Edit profile</Drawer.Title>
            <input aria-label="Name" />
          </Drawer.Content>
        </Drawer.VirtualKeyboardProvider>
      </Drawer.Root>,
    );
    expect(screen.getByRole('dialog', { name: 'Edit profile' })).not.toBeNull();
  });

  it('passes refs through to the popup and Close', () => {
    const popupRef = React.createRef<HTMLDivElement>();
    const closeRef = React.createRef<HTMLButtonElement>();
    render(
      <Drawer.Root defaultOpen>
        <Drawer.Content ref={popupRef}>
          <Drawer.Title>Title</Drawer.Title>
          <Drawer.Close ref={closeRef}>Close</Drawer.Close>
        </Drawer.Content>
      </Drawer.Root>,
    );
    expect(popupRef.current).toBe(screen.getByRole('dialog'));
    expect(closeRef.current).toBe(screen.getByRole('button', { name: 'Close' }));
  });
});
