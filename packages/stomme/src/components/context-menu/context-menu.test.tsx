import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { ContextMenu } from '.';
import { Theme } from '../theme';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function Example(props: {
  root?: Partial<ContextMenu.RootProps>;
  content?: Partial<ContextMenu.ContentProps>;
  children?: React.ReactNode;
}) {
  return (
    <ContextMenu.Root {...props.root}>
      <ContextMenu.Trigger>Right-click here</ContextMenu.Trigger>
      <ContextMenu.Content {...props.content}>
        {props.children ?? (
          <>
            <ContextMenu.Item shortcut="⌘ E">Edit</ContextMenu.Item>
            <ContextMenu.Item>Duplicate</ContextMenu.Item>
            <ContextMenu.Separator />
            <ContextMenu.Item color="red">Delete</ContextMenu.Item>
          </>
        )}
      </ContextMenu.Content>
    </ContextMenu.Root>
  );
}

function popup(): HTMLElement | null {
  return document.querySelector<HTMLElement>('.st-ContextMenuContent');
}

async function openMenu(): Promise<HTMLElement> {
  fireEvent.contextMenu(screen.getByText('Right-click here'), { clientX: 40, clientY: 60 });
  return waitFor(() => {
    const menu = screen.getByRole('menu');
    expect(menu).toBe(popup());
    return menu;
  });
}

describe('ContextMenu', () => {
  it('renders the trigger as a div, and no menu until it opens', () => {
    render(<Example />);
    expect(screen.getByText('Right-click here').tagName).toBe('DIV');
    expect(popup()).toBeNull();
  });

  it('opens on a right click, and choosing an item runs it and closes the menu', async () => {
    const onClick = vi.fn();
    render(
      <Example>
        <ContextMenu.Item onClick={onClick}>Edit</ContextMenu.Item>
      </Example>,
    );
    const trigger = screen.getByText('Right-click here');
    await openMenu();
    expect(trigger.hasAttribute('data-popup-open')).toBe(true);
    fireEvent.click(screen.getByRole('menuitem', { name: 'Edit' }));
    expect(onClick).toHaveBeenCalledOnce();
    await waitFor(() => {
      expect(popup()).toBeNull();
    });
  });

  it('stays closed while the Root is disabled', () => {
    render(<Example root={{ disabled: true }} />);
    fireEvent.contextMenu(screen.getByText('Right-click here'));
    expect(popup()).toBeNull();
  });

  it('closes on Escape', async () => {
    render(<Example />);
    const menu = await openMenu();
    fireEvent.keyDown(menu, { key: 'Escape' });
    await waitFor(() => {
      expect(popup()).toBeNull();
    });
  });

  it('styles the content at size 2, solid, by default, and takes size, variant and highContrast', async () => {
    const { rerender } = render(<Example />);
    await openMenu();
    expect(popup()?.className).toBe(
      'st-PopperContent st-BaseMenuContent st-ContextMenuContent st-variant-solid st-r-size-2',
    );
    rerender(
      <Example
        content={{
          size: { initial: '1', md: '2' },
          variant: 'soft',
          highContrast: true,
          color: 'indigo',
          width: '220px',
          className: 'mine',
        }}
      />,
    );
    const content = popup();
    expect(content?.className).toBe(
      'st-PopperContent st-BaseMenuContent st-ContextMenuContent st-variant-soft st-high-contrast st-r-size-1 md:st-r-size-2 st-r-w mine',
    );
    expect(content?.getAttribute('data-accent-color')).toBe('indigo');
    expect(content?.style.getPropertyValue('--st-w')).toBe('220px');
  });

  it('places the menu beside the pointer, aligned to its start, as Radix Themes does', async () => {
    // jsdom's layout viewport has no size, which the menu would flip away from.
    vi.spyOn(document.documentElement, 'clientWidth', 'get').mockReturnValue(1024);
    vi.spyOn(document.documentElement, 'clientHeight', 'get').mockReturnValue(768);
    render(<Example />);
    const content = await openMenu();
    await waitFor(() => {
      expect(content.getAttribute('data-side')).toBe('inline-end');
      expect(content.getAttribute('data-align')).toBe('start');
    });
    expect(content.parentElement?.className).toBe('st-ContextMenuPositioner');
  });

  it('puts the items in a scroll area that is not a tab stop', async () => {
    render(<Example />);
    const viewport = (await openMenu()).querySelector('.st-ScrollAreaViewport');
    expect(viewport?.getAttribute('tabindex')).toBe('-1');
    expect(viewport?.querySelectorAll('[role="menuitem"]')).toHaveLength(3);
  });

  it('gives items a shortcut and a colour', async () => {
    render(<Example />);
    await openMenu();
    const edit = screen.getByRole('menuitem', { name: /Edit/ });
    expect(edit.className).toBe('st-BaseMenuItem st-ContextMenuItem');
    expect(edit.querySelector('.st-BaseMenuShortcut')?.textContent).toBe('⌘ E');
    expect(screen.getByRole('menuitem', { name: 'Delete' }).getAttribute('data-accent-color')).toBe(
      'red',
    );
    expect(screen.getByRole('separator').className).toBe(
      'st-BaseMenuSeparator st-ContextMenuSeparator',
    );
  });

  it('ticks checkbox items and chooses radio items, keeping the menu open', async () => {
    const onCheckedChange = vi.fn();
    const onValueChange = vi.fn();
    render(
      <Example>
        <ContextMenu.CheckboxItem onCheckedChange={onCheckedChange}>
          Pinned
        </ContextMenu.CheckboxItem>
        <ContextMenu.RadioGroup defaultValue="light" onValueChange={onValueChange}>
          <ContextMenu.Label>Theme</ContextMenu.Label>
          <ContextMenu.RadioItem value="light">Light</ContextMenu.RadioItem>
          <ContextMenu.RadioItem value="dark">Dark</ContextMenu.RadioItem>
        </ContextMenu.RadioGroup>
      </Example>,
    );
    await openMenu();
    const checkbox = screen.getByRole('menuitemcheckbox', { name: 'Pinned' });
    expect(checkbox.className).toBe(
      'st-BaseMenuItem st-BaseMenuCheckboxItem st-ContextMenuItem st-ContextMenuCheckboxItem',
    );
    fireEvent.click(checkbox);
    expect(onCheckedChange).toHaveBeenCalledWith(true, expect.anything());
    expect(screen.getByRole('group', { name: 'Theme' }).className).toBe(
      'st-BaseMenuRadioGroup st-ContextMenuRadioGroup',
    );
    fireEvent.click(screen.getByRole('menuitemradio', { name: 'Dark' }));
    expect(onValueChange).toHaveBeenCalledWith('dark', expect.anything());
    expect(popup()).not.toBeNull();
  });

  it('renders a Label outside a group as plain text', async () => {
    render(
      <Example>
        <ContextMenu.Label>Actions</ContextMenu.Label>
        <ContextMenu.Item>Edit</ContextMenu.Item>
      </Example>,
    );
    await openMenu();
    const label = screen.getByText('Actions');
    expect(label.tagName).toBe('DIV');
    expect(label.className).toBe('st-BaseMenuLabel st-ContextMenuLabel');
  });

  it('opens a submenu that takes the look of its menu', async () => {
    render(
      <Example content={{ size: '1', variant: 'soft', color: 'red' }}>
        <ContextMenu.Sub>
          <ContextMenu.SubTrigger>More</ContextMenu.SubTrigger>
          <ContextMenu.SubContent>
            <ContextMenu.Item>Archive</ContextMenu.Item>
          </ContextMenu.SubContent>
        </ContextMenu.Sub>
      </Example>,
    );
    await openMenu();
    const trigger = screen.getByRole('menuitem', { name: 'More' });
    expect(trigger.className).toBe(
      'st-BaseMenuItem st-BaseMenuSubTrigger st-ContextMenuItem st-ContextMenuSubTrigger',
    );
    fireEvent.click(trigger);
    const sub = await waitFor(() => {
      const element = document.querySelector<HTMLElement>('.st-ContextMenuSubContent');
      expect(element).not.toBeNull();
      return element;
    });
    expect(sub?.className).toBe(
      'st-PopperContent st-BaseMenuContent st-ContextMenuContent st-BaseMenuSubContent st-ContextMenuSubContent st-variant-soft st-r-size-1',
    );
    expect(sub?.getAttribute('data-accent-color')).toBe('red');
    expect(screen.getByRole('menuitem', { name: 'Archive' })).toBeTruthy();
  });

  it('carries the Theme it was rendered in into the portal', async () => {
    render(
      <Theme accentColor="crimson">
        <Theme appearance="dark">
          <Example />
        </Theme>
      </Theme>,
    );
    const theme = (await openMenu()).closest('.stomme');
    expect(theme?.className).toBe('stomme dark st-PortalTheme st-ContextMenuTheme');
    expect(theme?.getAttribute('data-accent-color')).toBe('crimson');
  });

  it('passes refs through to the trigger, the popup and the items', async () => {
    const triggerRef = React.createRef<HTMLDivElement>();
    const popupRef = React.createRef<HTMLDivElement>();
    const itemRef = React.createRef<HTMLDivElement>();
    render(
      <ContextMenu.Root>
        <ContextMenu.Trigger ref={triggerRef}>Right-click here</ContextMenu.Trigger>
        <ContextMenu.Content ref={popupRef}>
          <ContextMenu.Item ref={itemRef}>Item</ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu.Root>,
    );
    expect(triggerRef.current).toBe(screen.getByText('Right-click here'));
    await openMenu();
    expect(popupRef.current).toBe(popup());
    expect(itemRef.current).toBe(screen.getByRole('menuitem', { name: 'Item' }));
  });
});
