import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { AlertDialog } from '.';
import { Button } from '../button';
import { Theme } from '../theme';

afterEach(cleanup);

function Example(props: {
  content?: Partial<AlertDialog.ContentProps>;
  cancel?: boolean;
  onAction?: () => void;
}) {
  const { content, cancel = true, onAction } = props;
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger render={<Button color="red" />}>Revoke access</AlertDialog.Trigger>
      <AlertDialog.Content {...content}>
        <AlertDialog.Title>Revoke access</AlertDialog.Title>
        <AlertDialog.Description>Existing sessions will be expired.</AlertDialog.Description>
        <a href="#details">Details</a>
        {cancel && (
          <AlertDialog.Cancel render={<Button variant="soft" color="gray" />}>
            Cancel
          </AlertDialog.Cancel>
        )}
        <AlertDialog.Action render={<Button color="red" />} onClick={onAction}>
          Revoke
        </AlertDialog.Action>
      </AlertDialog.Content>
    </AlertDialog.Root>
  );
}

function open(): HTMLElement {
  fireEvent.click(screen.getByRole('button', { name: 'Revoke access' }));
  return screen.getByRole('alertdialog');
}

describe('AlertDialog', () => {
  it('renders nothing until the trigger is pressed', () => {
    render(<Example />);
    expect(screen.queryByRole('alertdialog')).toBeNull();
    const trigger = screen.getByRole('button', { name: 'Revoke access' });
    expect(trigger.className).toContain('st-Button');
  });

  it('opens an alert dialog named and described by its title and description', () => {
    render(<Example />);
    const dialog = open();
    expect(screen.getByRole('alertdialog', { name: 'Revoke access' })).toBe(dialog);
    expect(
      screen.getByRole('alertdialog', { description: 'Existing sessions will be expired.' }),
    ).toBe(dialog);
  });

  it('styles the popup and the backdrop before it', () => {
    render(<Example content={{ size: { initial: '1', md: '4' }, maxWidth: '450px' }} />);
    const dialog = open();
    expect(dialog.className).toBe(
      'st-BaseDialogPopup st-AlertDialogPopup st-align-center st-r-size-1 md:st-r-size-4 st-r-max-w',
    );
    expect(dialog.style.getPropertyValue('--st-max-w')).toBe('450px');
    const backdrop = dialog.previousElementSibling;
    expect(backdrop?.className).toBe('st-BaseDialogBackdrop st-AlertDialogBackdrop');
  });

  it('defaults to size 3, centred', () => {
    render(<Example />);
    expect(open().className).toBe(
      'st-BaseDialogPopup st-AlertDialogPopup st-align-center st-r-size-3',
    );
    cleanup();
    render(<Example content={{ align: 'start' }} />);
    expect(open().className).toContain('st-align-start');
  });

  it("keeps ui-sdk's className and style functions on the popup", () => {
    render(
      <Example
        content={{
          className: (state) => (state.open ? 'is-open' : undefined),
          style: (state) => ({ outlineWidth: state.nested ? 2 : 1 }),
          width: '300px',
        }}
      />,
    );
    const dialog = open();
    expect(dialog.className).toBe(
      'st-BaseDialogPopup st-AlertDialogPopup st-align-center st-r-size-3 st-r-w is-open',
    );
    expect(dialog.style.getPropertyValue('--st-w')).toBe('300px');
    expect(dialog.style.outlineWidth).toBe('1px');
  });

  it('opens in place, inside the Theme it was rendered in', () => {
    render(
      <Theme accentColor="crimson" radius="large" dir="rtl">
        <Theme appearance="dark" scaling="90%" data-testid="nested">
          <Example />
        </Theme>
      </Theme>,
    );
    const dialog = open();
    // No portal: the popup inherits the Theme's tokens and direction from the DOM.
    expect(dialog.closest('.stomme')).toBe(screen.getByTestId('nested'));
    expect(dialog.closest('[dir]')?.getAttribute('dir')).toBe('rtl');
  });

  it('renders the title as a size 5 heading and the description as size 3 text', () => {
    render(<Example />);
    open();
    const title = screen.getByRole('heading', { name: 'Revoke access', level: 2 });
    expect(title.className).toBe(
      'st-Heading st-AlertDialogTitle st-r-size-5 st-r-lt-start st-r-mb-3',
    );
    const description = screen.getByText('Existing sessions will be expired.');
    expect(description.tagName).toBe('P');
    expect(description.className).toBe('st-Text st-AlertDialogDescription st-r-size-3');
  });

  it('takes Heading and Text props on the title and description', () => {
    render(
      <AlertDialog.Root defaultOpen>
        <AlertDialog.Content>
          <AlertDialog.Title size="3" mb="0" color="red" render={<h3 />}>
            Delete
          </AlertDialog.Title>
          <AlertDialog.Description size="2" color="gray" highContrast>
            Gone for good.
          </AlertDialog.Description>
        </AlertDialog.Content>
      </AlertDialog.Root>,
    );
    const title = screen.getByRole('heading', { name: 'Delete', level: 3 });
    expect(title.className).toBe(
      'st-Heading st-AlertDialogTitle st-r-size-3 st-r-lt-start st-r-mb-0',
    );
    expect(title.dataset.accentColor).toBe('red');
    const description = screen.getByText('Gone for good.');
    expect(description.className).toBe(
      'st-Text st-AlertDialogDescription st-high-contrast st-r-size-2',
    );
    expect(description.dataset.accentColor).toBe('gray');
  });

  it('focuses Cancel when it opens', async () => {
    render(<Example />);
    open();
    const cancel = screen.getByRole('button', { name: 'Cancel' });
    await waitFor(() => {
      expect(document.activeElement).toBe(cancel);
    });
  });

  it('focuses the first focusable element without a Cancel', async () => {
    render(<Example cancel={false} />);
    open();
    const link = screen.getByRole('link', { name: 'Details' });
    await waitFor(() => {
      expect(document.activeElement).toBe(link);
    });
  });

  it('lets initialFocus override the Cancel', async () => {
    function Focused() {
      const ref = React.useRef<HTMLButtonElement>(null);
      return (
        <AlertDialog.Root>
          <AlertDialog.Trigger>Open</AlertDialog.Trigger>
          <AlertDialog.Content initialFocus={() => ref.current}>
            <AlertDialog.Title>Title</AlertDialog.Title>
            <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
            <AlertDialog.Action ref={ref}>Confirm</AlertDialog.Action>
          </AlertDialog.Content>
        </AlertDialog.Root>
      );
    }
    render(<Focused />);
    fireEvent.click(screen.getByRole('button', { name: 'Open' }));
    const confirm = screen.getByRole('button', { name: 'Confirm' });
    await waitFor(() => {
      expect(document.activeElement).toBe(confirm);
    });
  });

  it("passes the Cancel's ref through", () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(
      <AlertDialog.Root defaultOpen>
        <AlertDialog.Content>
          <AlertDialog.Title>Title</AlertDialog.Title>
          <AlertDialog.Cancel ref={ref}>Cancel</AlertDialog.Cancel>
        </AlertDialog.Content>
      </AlertDialog.Root>,
    );
    expect(ref.current).toBe(screen.getByRole('button', { name: 'Cancel' }));
  });

  it.each(['Cancel', 'Revoke'])('closes on %s', async (name) => {
    const onAction = vi.fn();
    render(<Example onAction={onAction} />);
    open();
    fireEvent.click(screen.getByRole('button', { name }));
    await waitFor(() => {
      expect(screen.queryByRole('alertdialog')).toBeNull();
    });
    expect(onAction).toHaveBeenCalledTimes(name === 'Revoke' ? 1 : 0);
  });

  it.each([
    ['Cancel', 'cancel'],
    ['Revoke', 'confirm'],
  ])('reports which button closed it: %s gives %s', async (name, value) => {
    const onOpenChange = vi.fn();
    render(
      <AlertDialog.Root defaultOpen onOpenChange={onOpenChange}>
        <AlertDialog.Content>
          <AlertDialog.Title>Revoke access</AlertDialog.Title>
          <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
          <AlertDialog.Action>Revoke</AlertDialog.Action>
        </AlertDialog.Content>
      </AlertDialog.Root>,
    );
    fireEvent.click(screen.getByRole('button', { name }));
    await waitFor(() => {
      expect(onOpenChange).toHaveBeenCalledWith(
        false,
        expect.objectContaining({ returnValue: value }),
      );
    });
  });

  it('stays open on a press outside', async () => {
    render(<Example />);
    open();
    await act(async () => {
      fireEvent.pointerDown(document.body);
      fireEvent.mouseDown(document.body);
      fireEvent.click(document.body);
      await Promise.resolve();
    });
    expect(screen.queryByRole('alertdialog')).not.toBeNull();
  });

  it('renders into the container and can stay mounted while closed', () => {
    const container = document.createElement('div');
    document.body.append(container);
    render(
      <AlertDialog.Root>
        <AlertDialog.Content container={container} keepMounted>
          <AlertDialog.Title>Title</AlertDialog.Title>
        </AlertDialog.Content>
      </AlertDialog.Root>,
    );
    const popup = container.querySelector('.st-AlertDialogPopup');
    expect(popup).not.toBeNull();
    expect(popup?.hasAttribute('hidden')).toBe(true);
    container.remove();
  });
});
