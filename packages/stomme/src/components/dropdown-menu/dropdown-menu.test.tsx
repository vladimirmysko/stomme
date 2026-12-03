import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { DropdownMenu } from '.';
import { Button } from '../button';
import { Theme } from '../theme';

afterEach(cleanup);

function Example(props: {
  root?: Partial<DropdownMenu.RootProps>;
  content?: Partial<DropdownMenu.ContentProps>;
  children?: React.ReactNode;
}) {
  return (
    <DropdownMenu.Root {...props.root}>
      <DropdownMenu.Trigger render={<Button variant="soft" />}>
        Options
        <DropdownMenu.TriggerIcon />
      </DropdownMenu.Trigger>
      <DropdownMenu.Content {...props.content}>
        {props.children ?? (
          <>
            <DropdownMenu.Item shortcut="⌘ E">Edit</DropdownMenu.Item>
            <DropdownMenu.Item>Duplicate</DropdownMenu.Item>
            <DropdownMenu.Separator />
            <DropdownMenu.Item color="red">Delete</DropdownMenu.Item>
          </>
        )}
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}

function popup(): HTMLElement | null {
  return document.querySelector<HTMLElement>('.st-DropdownMenuContent');
}

describe('DropdownMenu', () => {
  it('renders the trigger as the button it is given, and no menu until it opens', () => {
    render(<Example />);
    const trigger = screen.getByRole('button', { name: 'Options' });
    expect(trigger.className).toContain('st-Button');
    expect(trigger.querySelector('svg')?.getAttribute('width')).toBe('9');
    expect(popup()).toBeNull();
  });

  it('opens on a click, and choosing an item runs it and closes the menu', async () => {
    const onClick = vi.fn();
    render(
      <Example>
        <DropdownMenu.Item onClick={onClick}>Edit</DropdownMenu.Item>
      </Example>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Options' }));
    await waitFor(() => {
      expect(screen.getByRole('menu')).toBe(popup());
    });
    fireEvent.click(screen.getByRole('menuitem', { name: 'Edit' }));
    expect(onClick).toHaveBeenCalledOnce();
    await waitFor(() => {
      expect(popup()).toBeNull();
    });
  });

  it('closes on Escape', async () => {
    render(<Example root={{ defaultOpen: true }} />);
    fireEvent.keyDown(screen.getByRole('menu'), { key: 'Escape' });
    await waitFor(() => {
      expect(popup()).toBeNull();
    });
  });

  it('styles the content at size 2, solid, by default, and takes size, variant and highContrast', () => {
    const { rerender } = render(<Example root={{ defaultOpen: true }} />);
    expect(popup()?.className).toBe(
      'st-PopperContent st-BaseMenuContent st-DropdownMenuContent st-variant-solid st-r-size-2',
    );
    rerender(
      <Example
        root={{ defaultOpen: true }}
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
      'st-PopperContent st-BaseMenuContent st-DropdownMenuContent st-variant-soft st-high-contrast st-r-size-1 md:st-r-size-2 st-r-w mine',
    );
    expect(content?.getAttribute('data-accent-color')).toBe('indigo');
    expect(content?.style.getPropertyValue('--st-w')).toBe('220px');
  });

  it('places the menu below the trigger, aligned to its start, as Radix Themes does', () => {
    render(<Example root={{ defaultOpen: true }} />);
    const content = popup();
    expect(content?.getAttribute('data-side')).toBe('bottom');
    expect(content?.getAttribute('data-align')).toBe('start');
    expect(content?.parentElement?.className).toBe('st-DropdownMenuPositioner');
  });

  it('puts the items in a scroll area that is not a tab stop', () => {
    render(<Example root={{ defaultOpen: true }} />);
    const viewport = popup()?.querySelector('.st-ScrollAreaViewport');
    expect(viewport?.getAttribute('tabindex')).toBe('-1');
    expect(viewport?.querySelectorAll('[role="menuitem"]')).toHaveLength(3);
  });

  it('gives items a shortcut and a colour', () => {
    render(<Example root={{ defaultOpen: true }} />);
    const edit = screen.getByRole('menuitem', { name: /Edit/ });
    expect(edit.className).toBe('st-BaseMenuItem st-DropdownMenuItem');
    expect(edit.querySelector('.st-BaseMenuShortcut')?.textContent).toBe('⌘ E');
    const remove = screen.getByRole('menuitem', { name: 'Delete' });
    expect(remove.getAttribute('data-accent-color')).toBe('red');
    expect(remove.querySelector('.st-BaseMenuShortcut')).toBeNull();
    expect(screen.getByRole('separator').className).toBe(
      'st-BaseMenuSeparator st-DropdownMenuSeparator',
    );
  });

  it('ticks checkbox items and keeps the menu open', async () => {
    const onCheckedChange = vi.fn();
    render(
      <Example root={{ defaultOpen: true }}>
        <DropdownMenu.CheckboxItem onCheckedChange={onCheckedChange} shortcut="⌘ B">
          Bookmarks bar
        </DropdownMenu.CheckboxItem>
      </Example>,
    );
    const item = screen.getByRole('menuitemcheckbox', { name: /Bookmarks bar/ });
    expect(item.className).toContain('st-BaseMenuCheckboxItem');
    expect(item.querySelector('.st-BaseMenuItemIndicatorIcon')).toBeNull();
    fireEvent.click(item);
    expect(onCheckedChange).toHaveBeenCalledWith(true, expect.anything());
    await waitFor(() => {
      expect(item.getAttribute('aria-checked')).toBe('true');
      expect(item.querySelector('.st-BaseMenuItemIndicatorIcon')).not.toBeNull();
    });
    expect(popup()).not.toBeNull();
  });

  it('chooses one radio item of a group, which a Label names', async () => {
    const onValueChange = vi.fn();
    render(
      <Example root={{ defaultOpen: true }}>
        <DropdownMenu.RadioGroup defaultValue="light" onValueChange={onValueChange}>
          <DropdownMenu.Label>Theme</DropdownMenu.Label>
          <DropdownMenu.RadioItem value="light">Light</DropdownMenu.RadioItem>
          <DropdownMenu.RadioItem value="dark">Dark</DropdownMenu.RadioItem>
        </DropdownMenu.RadioGroup>
      </Example>,
    );
    const group = screen.getByRole('group', { name: 'Theme' });
    expect(group.className).toBe('st-BaseMenuRadioGroup st-DropdownMenuRadioGroup');
    expect(screen.getByRole('menuitemradio', { name: 'Light' }).getAttribute('aria-checked')).toBe(
      'true',
    );
    fireEvent.click(screen.getByRole('menuitemradio', { name: 'Dark' }));
    expect(onValueChange).toHaveBeenCalledWith('dark', expect.anything());
    await waitFor(() => {
      expect(screen.getByRole('menuitemradio', { name: 'Dark' }).getAttribute('aria-checked')).toBe(
        'true',
      );
    });
  });

  it('renders a Label outside a group as plain text', () => {
    render(
      <Example root={{ defaultOpen: true }}>
        <DropdownMenu.Label className="mine">Actions</DropdownMenu.Label>
        <DropdownMenu.Item>Edit</DropdownMenu.Item>
      </Example>,
    );
    const label = screen.getByText('Actions');
    expect(label.tagName).toBe('DIV');
    expect(label.className).toBe('st-BaseMenuLabel st-DropdownMenuLabel mine');
  });

  it('labels a Group with the Label inside it', () => {
    render(
      <Example root={{ defaultOpen: true }}>
        <DropdownMenu.Group>
          <DropdownMenu.Label>Clipboard</DropdownMenu.Label>
          <DropdownMenu.Item>Copy</DropdownMenu.Item>
        </DropdownMenu.Group>
      </Example>,
    );
    expect(screen.getByRole('group', { name: 'Clipboard' }).className).toBe(
      'st-BaseMenuGroup st-DropdownMenuGroup',
    );
  });

  it('renders link items as links', () => {
    render(
      <Example root={{ defaultOpen: true }}>
        <DropdownMenu.LinkItem href="/docs">Docs</DropdownMenu.LinkItem>
      </Example>,
    );
    const link = screen.getByRole('menuitem', { name: 'Docs' });
    expect(link.tagName).toBe('A');
    expect(link.getAttribute('href')).toBe('/docs');
  });

  it('opens a submenu that takes the look of its menu', async () => {
    render(
      <Example root={{ defaultOpen: true }} content={{ size: '1', variant: 'soft', color: 'red' }}>
        <DropdownMenu.Sub>
          <DropdownMenu.SubTrigger>More</DropdownMenu.SubTrigger>
          <DropdownMenu.SubContent>
            <DropdownMenu.Item>Archive</DropdownMenu.Item>
          </DropdownMenu.SubContent>
        </DropdownMenu.Sub>
      </Example>,
    );
    const trigger = screen.getByRole('menuitem', { name: 'More' });
    expect(trigger.className).toContain('st-BaseMenuSubTrigger');
    expect(trigger.querySelector('.st-BaseMenuSubTriggerIcon')).not.toBeNull();
    fireEvent.click(trigger);
    const sub = await waitFor(() => {
      const element = document.querySelector<HTMLElement>('.st-DropdownMenuSubContent');
      expect(element).not.toBeNull();
      return element;
    });
    expect(sub?.className).toBe(
      'st-PopperContent st-BaseMenuContent st-DropdownMenuContent st-BaseMenuSubContent st-DropdownMenuSubContent st-variant-soft st-r-size-1',
    );
    expect(sub?.getAttribute('data-accent-color')).toBe('red');
    expect(screen.getByRole('menuitem', { name: 'Archive' })).toBeTruthy();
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
    expect(theme?.className).toBe('stomme dark st-PortalTheme st-DropdownMenuTheme');
    expect(theme?.getAttribute('data-accent-color')).toBe('crimson');
  });

  it('opens from a trigger outside the Root through a handle', async () => {
    const handle = DropdownMenu.createHandle();
    render(
      <>
        <DropdownMenu.Trigger handle={handle}>Elsewhere</DropdownMenu.Trigger>
        <DropdownMenu.Root handle={handle}>
          <DropdownMenu.Content>
            <DropdownMenu.Item>Handled</DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Root>
      </>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Elsewhere' }));
    await waitFor(() => {
      expect(screen.getByRole('menuitem', { name: 'Handled' })).toBeTruthy();
    });
  });

  it('passes refs through to the trigger, the popup and the items', () => {
    const triggerRef = React.createRef<HTMLButtonElement>();
    const popupRef = React.createRef<HTMLDivElement>();
    const itemRef = React.createRef<HTMLDivElement>();
    render(
      <DropdownMenu.Root defaultOpen>
        <DropdownMenu.Trigger ref={triggerRef}>Trigger</DropdownMenu.Trigger>
        <DropdownMenu.Content ref={popupRef}>
          <DropdownMenu.Item ref={itemRef}>Item</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>,
    );
    expect(triggerRef.current).toBe(screen.getByRole('button', { name: 'Trigger' }));
    expect(popupRef.current).toBe(popup());
    expect(itemRef.current).toBe(screen.getByRole('menuitem', { name: 'Item' }));
  });
});
