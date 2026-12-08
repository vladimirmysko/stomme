import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Autocomplete } from '.';
import { MagnifyingGlassIcon } from '../../icons';
import { Field } from '../field';
import { Theme } from '../theme';

afterEach(cleanup);

const fruits = ['Apple', 'Apricot', 'Banana', 'Cherry'];

function Example(props: {
  root?: Partial<Omit<Autocomplete.RootProps<string>, 'items'>>;
  input?: Partial<Autocomplete.InputProps>;
  content?: Partial<Autocomplete.ContentProps>;
  slots?: React.ReactNode;
}) {
  return (
    <Autocomplete.Root items={fruits} {...props.root}>
      <Autocomplete.Input aria-label="Fruit" {...props.input}>
        {props.slots}
      </Autocomplete.Input>
      <Autocomplete.Content {...props.content}>
        <Autocomplete.Empty>No fruit found.</Autocomplete.Empty>
        <Autocomplete.List>
          {(fruit: string) => (
            <Autocomplete.Item key={fruit} value={fruit}>
              {fruit}
            </Autocomplete.Item>
          )}
        </Autocomplete.List>
      </Autocomplete.Content>
    </Autocomplete.Root>
  );
}

function input(): HTMLInputElement {
  return screen.getByRole<HTMLInputElement>('combobox', { name: 'Fruit' });
}

function popup(): HTMLElement | null {
  return document.querySelector<HTMLElement>('.st-AutocompleteContent');
}

/** Types into the input. Base UI opens the list only for typed input, which has an `inputType`. */
function type(value: string): void {
  act(() => {
    input().focus();
  });
  fireEvent.input(input(), { target: { value }, inputType: 'insertText' });
}

describe('Autocomplete.Input', () => {
  it('renders a surface size 2 field box around a combobox input', () => {
    render(<Example />);
    const field = input();
    expect(field.tagName).toBe('INPUT');
    expect(field.className).toBe('st-FieldInput');
    expect(field.getAttribute('spellcheck')).toBe('false');
    expect(field.parentElement?.className).toBe(
      'st-FieldControl st-variant-surface st-AutocompleteInputGroup st-r-size-2',
    );
  });

  it('puts the box props on the box and the rest on the input', () => {
    const ref = React.createRef<HTMLInputElement>();
    render(
      <Example
        root={{ size: { initial: '1', md: '3' } }}
        input={{
          ref,
          variant: 'soft',
          color: 'crimson',
          radius: 'full',
          mt: '2',
          className: 'mine',
          style: { width: 200 },
          placeholder: 'Search',
          name: 'fruit',
        }}
      />,
    );
    const field = input();
    expect(ref.current).toBe(field);
    expect(field.getAttribute('placeholder')).toBe('Search');
    expect(field.hasAttribute('style')).toBe(false);
    const box = field.parentElement;
    expect(box?.className).toBe(
      'st-FieldControl st-variant-soft st-AutocompleteInputGroup st-r-size-1 md:st-r-size-3 st-r-mt-2 mine',
    );
    expect(box?.dataset.accentColor).toBe('crimson');
    expect(box?.dataset.radius).toBe('full');
    expect(box?.style.width).toBe('200px');
  });

  it('takes a size of its own over the Root’s', () => {
    render(<Example root={{ size: '1' }} input={{ size: '3' }} />);
    expect(input().parentElement?.className).toContain('st-r-size-3');
  });

  it('renders slots beside the input, as a field does', () => {
    render(
      <Example
        slots={
          <Autocomplete.Slot>
            <MagnifyingGlassIcon />
          </Autocomplete.Slot>
        }
      />,
    );
    const [field, slot] = Array.from(input().parentElement?.children ?? []);
    expect(field?.tagName).toBe('INPUT');
    expect(slot?.className).toBe('st-FieldSlot');
  });

  it('is labelled by a Field.Label around it', () => {
    render(
      <Field.Root>
        <Field.Label>Favourite fruit</Field.Label>
        <Autocomplete.Root items={fruits}>
          <Autocomplete.Input />
        </Autocomplete.Root>
      </Field.Root>,
    );
    expect(screen.getByRole('combobox', { name: 'Favourite fruit' })).toBeTruthy();
  });
});

describe('Autocomplete.Content', () => {
  it('opens on typing, with the matching items', async () => {
    render(<Example />);
    expect(popup()).toBeNull();
    type('ap');
    await waitFor(() => {
      expect(popup()).not.toBeNull();
    });
    const options = screen.getAllByRole('option').map((option) => option.textContent);
    expect(options).toEqual(['Apple', 'Apricot']);
    expect(screen.getAllByRole('option')[0]?.className).toBe('st-AutocompleteItem');
  });

  it('fills the input with a chosen item', async () => {
    const onValueChange = vi.fn();
    render(<Example root={{ onValueChange }} />);
    type('ch');
    fireEvent.click(await screen.findByRole('option', { name: 'Cherry' }));
    expect(input().value).toBe('Cherry');
    expect(onValueChange).toHaveBeenLastCalledWith('Cherry', expect.anything());
  });

  it('shows Empty when nothing matches, and leaves it empty otherwise', async () => {
    render(<Example root={{ defaultOpen: true }} />);
    const empty = document.querySelector('.st-AutocompleteEmpty');
    expect(empty?.textContent).toBe('');
    type('zz');
    await waitFor(() => {
      expect(empty?.textContent).toBe('No fruit found.');
    });
  });

  it('styles the popup at the Root’s size, solid, placed below the input', () => {
    render(<Example root={{ defaultOpen: true, size: '3' }} />);
    const content = popup();
    expect(content?.className).toBe(
      'st-PopperContent st-AutocompleteContent st-variant-solid st-r-size-3',
    );
    expect(content?.getAttribute('data-side')).toBe('bottom');
    expect(content?.getAttribute('data-align')).toBe('start');
    expect(content?.parentElement?.className).toBe('st-AutocompletePositioner');
  });

  it('keeps its defaults that are not for placement off the positioner', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(<Example root={{ defaultOpen: true }} />);
    const positioner = popup()?.parentElement;
    expect(positioner?.hasAttribute('contentvariant')).toBe(false);
    expect(positioner?.hasAttribute('size')).toBe(false);
    expect(error).not.toHaveBeenCalled();
    error.mockRestore();
  });

  it('takes its own size, variant, colour, high contrast and the width props', () => {
    render(
      <Example
        root={{ defaultOpen: true }}
        content={{
          size: { initial: '1', md: '2' },
          variant: 'soft',
          color: 'green',
          highContrast: true,
          width: '300px',
          className: 'mine',
        }}
      />,
    );
    const content = popup();
    expect(content?.className).toBe(
      'st-PopperContent st-AutocompleteContent st-variant-soft st-high-contrast st-r-size-1 md:st-r-size-2 st-r-w mine',
    );
    expect(content?.dataset.accentColor).toBe('green');
    expect(content?.style.getPropertyValue('--st-w')).toBe('300px');
  });

  it('scrolls the list in a ScrollArea that is not a tab stop', () => {
    render(<Example root={{ defaultOpen: true }} />);
    const viewport = popup()?.querySelector('.st-ScrollAreaViewport');
    expect(viewport?.closest('.st-ScrollAreaRoot')?.parentElement).toBe(popup());
    expect(viewport?.getAttribute('tabindex')).toBe('-1');
    expect(viewport?.querySelector('.st-AutocompleteList')?.getAttribute('role')).toBe('listbox');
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
    expect(theme?.className).toBe('stomme dark st-PortalTheme st-AutocompleteTheme');
    expect(theme?.getAttribute('data-accent-color')).toBe('crimson');
  });
});

describe('Autocomplete.Clear and Autocomplete.Trigger', () => {
  it('render gray ghost icon buttons sized to the field', () => {
    render(
      <Example
        root={{ size: { initial: '2', md: '3' }, defaultValue: 'Apple' }}
        slots={
          <Autocomplete.Slot>
            <Autocomplete.Clear />
            <Autocomplete.Trigger />
          </Autocomplete.Slot>
        }
      />,
    );
    const clear = screen.getByRole('button', { name: 'Clear' });
    expect(clear.className).toBe(
      'st-BaseButton st-IconButton st-variant-ghost st-r-size-1 md:st-r-size-2 st-AutocompleteClear',
    );
    expect(clear.dataset.accentColor).toBe('gray');
    expect(clear.querySelector('svg')?.getAttribute('class')).toBe('st-Icon');
    const trigger = screen.getByRole('button', { name: 'Show suggestions' });
    expect(trigger.className).toContain('st-AutocompleteTrigger');
  });

  it('clear the input, and show the clear button only while it has text', () => {
    render(
      <Example
        root={{ defaultValue: 'Apple' }}
        slots={
          <Autocomplete.Slot>
            <Autocomplete.Clear aria-label="Erase" />
          </Autocomplete.Slot>
        }
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Erase' }));
    expect(input().value).toBe('');
    expect(screen.queryByRole('button', { name: 'Erase' })).toBeNull();
  });

  it('open the list from the trigger', async () => {
    render(
      <Example
        slots={
          <Autocomplete.Slot>
            <Autocomplete.Trigger />
          </Autocomplete.Slot>
        }
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Show suggestions' }));
    await waitFor(() => {
      expect(screen.getAllByRole('option')).toHaveLength(fruits.length);
    });
  });
});

describe('Autocomplete groups', () => {
  it('give groups, labels and separators their classes', () => {
    const groups = [
      { value: 'Fruits', items: ['Apple'] },
      { value: 'Herbs', items: ['Basil'] },
    ];
    render(
      <Autocomplete.Root items={groups} defaultOpen>
        <Autocomplete.Input aria-label="Produce" />
        <Autocomplete.Content>
          <Autocomplete.List>
            {(group: (typeof groups)[number]) => (
              <React.Fragment key={group.value}>
                <Autocomplete.Separator />
                <Autocomplete.Group items={group.items}>
                  <Autocomplete.GroupLabel>{group.value}</Autocomplete.GroupLabel>
                  <Autocomplete.Collection>
                    {(item: string) => (
                      <Autocomplete.Item key={item} value={item}>
                        {item}
                      </Autocomplete.Item>
                    )}
                  </Autocomplete.Collection>
                </Autocomplete.Group>
              </React.Fragment>
            )}
          </Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete.Root>,
    );
    const label = screen.getByText('Herbs');
    expect(label.className).toBe('st-AutocompleteGroupLabel');
    const group = screen.getByRole('group', { name: 'Herbs' });
    expect(group.className).toBe('st-AutocompleteGroup');
    expect(document.querySelectorAll('.st-AutocompleteSeparator')).toHaveLength(2);
  });
});
