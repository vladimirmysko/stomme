import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { Dialog } from '.';
import { Button } from '../button';
import { Theme } from '../theme';

afterEach(cleanup);

function Example(props: {
  root?: Partial<Dialog.RootProps>;
  content?: Partial<Dialog.ContentProps>;
}) {
  return (
    <Dialog.Root {...props.root}>
      <Dialog.Trigger render={<Button />}>Edit profile</Dialog.Trigger>
      <Dialog.Content {...props.content}>
        <Dialog.Title>Edit profile</Dialog.Title>
        <Dialog.Description>Make changes to your profile.</Dialog.Description>
        <input aria-label="Name" />
        <Dialog.Close render={<Button variant="soft" color="gray" />}>Cancel</Dialog.Close>
      </Dialog.Content>
    </Dialog.Root>
  );
}

function open(): HTMLElement {
  fireEvent.click(screen.getByRole('button', { name: 'Edit profile' }));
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

describe('Dialog', () => {
  it('renders nothing until the trigger is pressed', () => {
    render(<Example />);
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.getByRole('button', { name: 'Edit profile' }).className).toContain('st-Button');
  });

  it('opens a dialog named and described by its title and description', () => {
    render(<Example />);
    const dialog = open();
    expect(screen.getByRole('dialog', { name: 'Edit profile' })).toBe(dialog);
    expect(screen.getByRole('dialog', { description: 'Make changes to your profile.' })).toBe(
      dialog,
    );
  });

  it('styles the popup and the elements around it', () => {
    render(<Example content={{ size: { initial: '1', md: '4' }, maxWidth: '450px' }} />);
    const dialog = open();
    expect(dialog.className).toBe(
      'st-BaseDialogPopup st-DialogPopup st-r-size-1 md:st-r-size-4 st-r-max-w',
    );
    expect(dialog.style.getPropertyValue('--st-max-w')).toBe('450px');
    const padding = dialog.parentElement;
    expect(padding?.className).toBe(
      'st-BaseDialogScrollPadding st-DialogScrollPadding st-align-center',
    );
    const viewport = padding?.parentElement;
    expect(viewport?.className).toBe('st-BaseDialogViewport st-DialogViewport');
    expect(viewport?.previousElementSibling?.className).toBe(
      'st-BaseDialogBackdrop st-DialogBackdrop',
    );
  });

  it('defaults to size 3, centred, and takes align', () => {
    render(<Example content={{ align: 'start' }} />);
    const dialog = open();
    expect(dialog.className).toBe('st-BaseDialogPopup st-DialogPopup st-r-size-3');
    expect(dialog.parentElement?.className).toContain('st-align-start');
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
    expect(theme?.className).toBe('stomme dark st-PortalTheme st-BaseDialogTheme');
    expect(theme?.getAttribute('data-accent-color')).toBe('crimson');
  });

  it('renders the title as a size 5 heading and the description as size 3 text', () => {
    render(<Example />);
    open();
    expect(screen.getByRole('heading', { name: 'Edit profile', level: 2 }).className).toBe(
      'st-Heading st-DialogTitle st-r-size-5 st-r-lt-start st-r-mb-3',
    );
    expect(screen.getByText('Make changes to your profile.').className).toBe(
      'st-Text st-DialogDescription st-r-size-3',
    );
  });

  it('focuses the first focusable element when it opens', async () => {
    render(<Example />);
    open();
    const input = screen.getByRole('textbox', { name: 'Name' });
    await waitFor(() => {
      expect(document.activeElement).toBe(input);
    });
  });

  it('closes on Close', async () => {
    render(<Example />);
    open();
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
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
      const viewport = open().parentElement?.parentElement;
      expect(viewport?.className).toBe('st-BaseDialogViewport st-DialogViewport st-non-modal');
      expect(document.querySelector('.st-DialogBackdrop')).toBeNull();
    },
  );

  it('opens from a trigger outside the Root through a handle', () => {
    const handle = Dialog.createHandle();
    render(
      <>
        <Dialog.Trigger handle={handle}>Open elsewhere</Dialog.Trigger>
        <Dialog.Root handle={handle}>
          <Dialog.Content>
            <Dialog.Title>Handled</Dialog.Title>
          </Dialog.Content>
        </Dialog.Root>
      </>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Open elsewhere' }));
    expect(screen.getByRole('dialog', { name: 'Handled' })).not.toBeNull();
  });

  it('passes refs through to the popup and Close', () => {
    const popupRef = React.createRef<HTMLDivElement>();
    const closeRef = React.createRef<HTMLButtonElement>();
    render(
      <Dialog.Root defaultOpen>
        <Dialog.Content ref={popupRef}>
          <Dialog.Title>Title</Dialog.Title>
          <Dialog.Close ref={closeRef}>Close</Dialog.Close>
        </Dialog.Content>
      </Dialog.Root>,
    );
    expect(popupRef.current).toBe(screen.getByRole('dialog'));
    expect(closeRef.current).toBe(screen.getByRole('button', { name: 'Close' }));
  });
});
