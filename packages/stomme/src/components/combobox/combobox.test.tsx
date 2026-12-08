import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Combobox } from '.';
import { Field } from '../field';
import { Theme } from '../theme';

afterEach(cleanup);

const fruits = ['Apple', 'Apricot', 'Banana', 'Cherry'];

function Example(props: {
  root?: Partial<Omit<Combobox.RootProps<string>, 'items'>>;
  input?: Partial<Combobox.InputProps>;
  content?: Partial<Combobox.ContentProps>;
  slots?: React.ReactNode;
}) {
  return (
    <Combobox.Root items={fruits} {...props.root}>
      <Combobox.Input aria-label="Fruit" {...props.input}>
        {props.slots}
      </Combobox.Input>
      <Combobox.Content {...props.content}>
        <Combobox.Empty>No fruit found.</Combobox.Empty>
        <Combobox.List>
          {(fruit: string) => (
            <Combobox.Item key={fruit} value={fruit}>
              {fruit}
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Root>
  );
}

function MultipleExample(props: { defaultValue?: string[]; onValueChange?: () => void }) {
  return (
    <Combobox.Root items={fruits} multiple {...props}>
      <Combobox.InputGroup size="3" variant="soft">
        <Combobox.Chips aria-label="Selected fruits">
          <Combobox.Value>
            {(values: string[]) =>
              values.map((value) => (
                <Combobox.Chip key={value}>
                  {value}
                  <Combobox.ChipRemove aria-label={`Remove ${value}`} />
                </Combobox.Chip>
              ))
            }
          </Combobox.Value>
          <Combobox.Input aria-label="Fruits" />
        </Combobox.Chips>
      </Combobox.InputGroup>
      <Combobox.Content>
        <Combobox.List>
          {(fruit: string) => (
            <Combobox.Item key={fruit} value={fruit}>
              {fruit}
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Root>
  );
}

function input(name = 'Fruit'): HTMLInputElement {
  return screen.getByRole<HTMLInputElement>('combobox', { name });
}

function popup(): HTMLElement | null {
  return document.querySelector<HTMLElement>('.st-ComboboxContent');
}

/** Types into the input. Base UI opens the list only for typed input, which has an `inputType`. */
function type(value: string): void {
  act(() => {
    input().focus();
  });
  fireEvent.input(input(), { target: { value }, inputType: 'insertText' });
}

describe('Combobox.Input', () => {
  it('renders a surface size 2 field box around a combobox input', () => {
    render(<Example />);
    const field = input();
    expect(field.tagName).toBe('INPUT');
    expect(field.className).toBe('st-FieldInput st-ComboboxInput');
    expect(field.getAttribute('spellcheck')).toBe('false');
    expect(field.parentElement?.className).toBe(
      'st-FieldControl st-variant-surface st-ComboboxInputGroup st-r-size-2',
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
        }}
      />,
    );
    const field = input();
    expect(ref.current).toBe(field);
    expect(field.getAttribute('placeholder')).toBe('Search');
    expect(field.hasAttribute('style')).toBe(false);
    const box = field.parentElement;
    expect(box?.className).toBe(
      'st-FieldControl st-variant-soft st-ComboboxInputGroup st-r-size-1 md:st-r-size-3 st-r-mt-2 mine',
    );
    expect(box?.dataset.accentColor).toBe('crimson');
    expect(box?.dataset.radius).toBe('full');
    expect(box?.style.width).toBe('200px');
  });

  it('renders slots beside the input, as a field does', () => {
    render(<Example slots={<Combobox.Slot>$</Combobox.Slot>} />);
    const [field, slot] = Array.from(input().parentElement?.children ?? []);
    expect(field?.tagName).toBe('INPUT');
    expect(slot?.className).toBe('st-FieldSlot');
  });

  it('is labelled by a Field.Label around it', () => {
    render(
      <Field.Root>
        <Field.Label>Favourite fruit</Field.Label>
        <Combobox.Root items={fruits}>
          <Combobox.Input />
        </Combobox.Root>
      </Field.Root>,
    );
    expect(screen.getByRole('combobox', { name: 'Favourite fruit' })).toBeTruthy();
  });
});

describe('Combobox.Content', () => {
  it('opens on typing, with the matching items', async () => {
    render(<Example />);
    expect(popup()).toBeNull();
    type('ap');
    await waitFor(() => {
      expect(popup()).not.toBeNull();
    });
    const options = screen.getAllByRole('option').map((option) => option.textContent);
    expect(options).toEqual(['Apple', 'Apricot']);
    expect(screen.getAllByRole('option')[0]?.className).toBe('st-ComboboxItem');
  });

  it('selects a chosen item', async () => {
    const onValueChange = vi.fn();
    render(<Example root={{ onValueChange }} />);
    type('ch');
    fireEvent.click(await screen.findByRole('option', { name: 'Cherry' }));
    expect(input().value).toBe('Cherry');
    expect(onValueChange).toHaveBeenLastCalledWith('Cherry', expect.anything());
  });

  it('marks the selected item with a check', () => {
    render(<Example root={{ defaultValue: 'Banana', defaultOpen: true }} />);
    const selected = screen.getByRole('option', { name: 'Banana' });
    expect(selected.getAttribute('aria-selected')).toBe('true');
    const indicator = selected.querySelector('.st-ComboboxItemIndicator');
    expect(indicator?.querySelector('svg')?.getAttribute('class')).toBe(
      'st-ComboboxItemIndicatorIcon',
    );
    expect(
      screen.getByRole('option', { name: 'Apple' }).querySelector('.st-ComboboxItemIndicator'),
    ).toBeNull();
  });

  it('shows Empty when nothing matches, and leaves it empty otherwise', async () => {
    render(<Example root={{ defaultOpen: true }} />);
    const empty = document.querySelector('.st-ComboboxEmpty');
    expect(empty?.textContent).toBe('');
    type('zz');
    await waitFor(() => {
      expect(empty?.textContent).toBe('No fruit found.');
    });
  });

  it('styles the popup at the Root’s size, solid, placed below the input', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(<Example root={{ defaultOpen: true, size: '3' }} />);
    const content = popup();
    expect(content?.className).toBe(
      'st-PopperContent st-ComboboxContent st-variant-solid st-r-size-3',
    );
    expect(content?.getAttribute('data-side')).toBe('bottom');
    expect(content?.getAttribute('data-align')).toBe('start');
    const positioner = content?.parentElement;
    expect(positioner?.className).toBe('st-ComboboxPositioner');
    expect(positioner?.hasAttribute('contentvariant')).toBe(false);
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
      'st-PopperContent st-ComboboxContent st-variant-soft st-high-contrast st-r-size-1 md:st-r-size-2 st-r-w mine',
    );
    expect(content?.dataset.accentColor).toBe('green');
    expect(content?.style.getPropertyValue('--st-w')).toBe('300px');
  });

  it('scrolls the list in a ScrollArea that is not a tab stop', () => {
    render(<Example root={{ defaultOpen: true }} />);
    const viewport = popup()?.querySelector('.st-ScrollAreaViewport');
    expect(viewport?.closest('.st-ScrollAreaRoot')?.parentElement).toBe(popup());
    expect(viewport?.getAttribute('tabindex')).toBe('-1');
    expect(viewport?.querySelector('.st-ComboboxList')?.getAttribute('role')).toBe('listbox');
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
    expect(theme?.className).toBe('stomme dark st-PortalTheme st-ComboboxTheme');
    expect(theme?.getAttribute('data-accent-color')).toBe('crimson');
  });
});

describe('Combobox.Clear and Combobox.Trigger', () => {
  it('render gray ghost icon buttons sized to the field', () => {
    render(
      <Example
        root={{ size: { initial: '2', md: '3' }, defaultValue: 'Apple' }}
        slots={
          <Combobox.Slot>
            <Combobox.Clear />
            <Combobox.Trigger />
          </Combobox.Slot>
        }
      />,
    );
    const clear = screen.getByRole('button', { name: 'Clear' });
    expect(clear.className).toBe(
      'st-BaseButton st-IconButton st-variant-ghost st-r-size-1 md:st-r-size-2 st-ComboboxClear',
    );
    expect(clear.dataset.accentColor).toBe('gray');
    const trigger = screen.getByRole('button', { name: 'Show options' });
    expect(trigger.className).toContain('st-ComboboxTrigger');
  });

  it('clear the selection', () => {
    const onValueChange = vi.fn();
    render(
      <Example
        root={{ defaultValue: 'Apple', onValueChange }}
        slots={
          <Combobox.Slot>
            <Combobox.Clear />
          </Combobox.Slot>
        }
      />,
    );
    expect(input().value).toBe('Apple');
    fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
    expect(input().value).toBe('');
    expect(onValueChange).toHaveBeenLastCalledWith(null, expect.anything());
  });

  it('open the list from the trigger', async () => {
    render(
      <Example
        slots={
          <Combobox.Slot>
            <Combobox.Trigger />
          </Combobox.Slot>
        }
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Show options' }));
    await waitFor(() => {
      expect(screen.getAllByRole('option')).toHaveLength(fruits.length);
    });
  });
});

describe('Combobox chips', () => {
  it('render the selected values as chips, with the input inside the chips', () => {
    render(<MultipleExample defaultValue={['Apple', 'Cherry']} />);
    const field = input('Fruits');
    expect(field.className).toBe('st-FieldInput st-ComboboxInput');
    const chips = field.parentElement;
    expect(chips?.className).toBe('st-ComboboxChips');
    expect(chips?.parentElement?.className).toBe(
      'st-FieldControl st-variant-soft st-ComboboxInputGroup st-r-size-3',
    );
    const chip = screen.getByText('Apple');
    expect(chip.className).toBe('st-ComboboxChip');
    expect(document.querySelectorAll('.st-ComboboxChip')).toHaveLength(2);
  });

  it('keep the box props off an input inside the group', () => {
    render(
      <Combobox.Root items={fruits}>
        <Combobox.InputGroup>
          <Combobox.Input aria-label="Fruit" mt="2" variant="soft" />
        </Combobox.InputGroup>
      </Combobox.Root>,
    );
    expect(input().hasAttribute('mt')).toBe(false);
    expect(input().hasAttribute('variant')).toBe(false);
  });

  it('remove a value from its chip', () => {
    const onValueChange = vi.fn();
    render(<MultipleExample defaultValue={['Apple', 'Cherry']} onValueChange={onValueChange} />);
    const remove = screen.getByRole('button', { name: 'Remove Apple' });
    expect(remove.className).toBe('st-ComboboxChipRemove');
    expect(remove.querySelector('svg')).not.toBeNull();
    fireEvent.click(remove);
    expect(onValueChange).toHaveBeenLastCalledWith(['Cherry'], expect.anything());
    expect(document.querySelectorAll('.st-ComboboxChip')).toHaveLength(1);
  });

  it('add a chosen item to the value', async () => {
    const onValueChange = vi.fn();
    render(<MultipleExample defaultValue={['Apple']} onValueChange={onValueChange} />);
    act(() => {
      input('Fruits').focus();
    });
    fireEvent.input(input('Fruits'), { target: { value: 'ban' }, inputType: 'insertText' });
    fireEvent.click(await screen.findByRole('option', { name: 'Banana' }));
    expect(onValueChange).toHaveBeenLastCalledWith(['Apple', 'Banana'], expect.anything());
  });
});

describe('Combobox groups', () => {
  it('give groups, labels and separators their classes', () => {
    const groups = [
      { value: 'Fruits', items: ['Apple'] },
      { value: 'Herbs', items: ['Basil'] },
    ];
    render(
      <Combobox.Root items={groups} defaultOpen>
        <Combobox.Input aria-label="Produce" />
        <Combobox.Content>
          <Combobox.List>
            {(group: (typeof groups)[number]) => (
              <React.Fragment key={group.value}>
                <Combobox.Separator />
                <Combobox.Group items={group.items}>
                  <Combobox.GroupLabel>{group.value}</Combobox.GroupLabel>
                  <Combobox.Collection>
                    {(item: string) => (
                      <Combobox.Item key={item} value={item}>
                        {item}
                      </Combobox.Item>
                    )}
                  </Combobox.Collection>
                </Combobox.Group>
              </React.Fragment>
            )}
          </Combobox.List>
        </Combobox.Content>
      </Combobox.Root>,
    );
    expect(screen.getByText('Herbs').className).toBe('st-ComboboxGroupLabel');
    expect(screen.getByRole('group', { name: 'Herbs' }).className).toBe('st-ComboboxGroup');
    expect(document.querySelectorAll('.st-ComboboxSeparator')).toHaveLength(2);
  });
});
