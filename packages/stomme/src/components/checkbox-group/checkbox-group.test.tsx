import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

import { addStyles } from '../../test/styles';
import { Field } from '../field';
import { CheckboxGroup } from '.';

afterEach(cleanup);

const apples = ['fuji', 'gala', 'granny'] as const;

function Apples(props: CheckboxGroup.RootProps) {
  return (
    <CheckboxGroup.Root aria-label="Apples" {...props}>
      <CheckboxGroup.Item value="fuji">Fuji</CheckboxGroup.Item>
      <CheckboxGroup.Item value="gala">Gala</CheckboxGroup.Item>
      <CheckboxGroup.Item value="granny">Granny Smith</CheckboxGroup.Item>
    </CheckboxGroup.Root>
  );
}

describe('CheckboxGroup', () => {
  it('renders a group of labelled checkboxes', () => {
    render(<Apples defaultValue={['gala']} />);
    const group = screen.getByRole('group', { name: 'Apples' });
    expect(group.className).toBe('st-CheckboxGroupRoot');
    const gala = screen.getByRole('checkbox', { name: 'Gala' });
    expect(gala.getAttribute('aria-checked')).toBe('true');
    expect(gala.className).toBe(
      'st-BaseCheckbox st-CheckboxGroupItemCheckbox st-variant-surface st-r-size-2',
    );
    const label = gala.closest('label');
    expect(label?.className).toBe('st-Text st-r-size-2 st-CheckboxGroupItem');
    expect(label?.querySelector('.st-CheckboxGroupItemInner')?.textContent).toBe('Gala');
  });

  it('updates its value as items are ticked, by the box or the label', () => {
    const onValueChange = vi.fn();
    render(<Apples onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole('checkbox', { name: 'Fuji' }));
    expect(onValueChange).toHaveBeenLastCalledWith(['fuji'], expect.anything());
    fireEvent.click(screen.getByText('Granny Smith'));
    expect(onValueChange).toHaveBeenLastCalledWith(['fuji', 'granny'], expect.anything());
    expect(
      screen.getByRole('checkbox', { name: 'Granny Smith' }).getAttribute('aria-checked'),
    ).toBe('true');
  });

  it('gives every item the root’s look', () => {
    render(
      <Apples size={{ initial: '1', md: '3' }} variant="classic" color="grass" highContrast />,
    );
    const fuji = screen.getByRole('checkbox', { name: 'Fuji' });
    expect(fuji.className).toBe(
      'st-BaseCheckbox st-CheckboxGroupItemCheckbox st-variant-classic st-high-contrast st-r-size-1 md:st-r-size-3',
    );
    expect(fuji.dataset.accentColor).toBe('grass');
    expect(fuji.closest('label')?.className).toBe(
      'st-Text st-r-size-1 md:st-r-size-3 st-CheckboxGroupItem',
    );
  });

  it('names every input after the group, for forms', () => {
    const { container } = render(<Apples name="apple" defaultValue={['fuji']} />);
    // The items' inputs; ui-sdk adds one more, beside the group, for its validity.
    const inputs = [
      ...container.querySelectorAll<HTMLInputElement>('input[data-slot="checkbox-input"]'),
    ];
    expect(inputs.map((input) => input.name)).toEqual(['apple', 'apple', 'apple']);
    expect(inputs.filter((input) => input.checked).map((input) => input.value)).toEqual(['fuji']);
  });

  it('disables every item', () => {
    render(<Apples disabled />);
    for (const checkbox of screen.getAllByRole('checkbox')) {
      expect(checkbox.hasAttribute('data-disabled')).toBe(true);
    }
  });

  it('puts className, style and margins on the label, the rest on the checkbox', () => {
    const ref = React.createRef<HTMLElement>();
    render(
      <CheckboxGroup.Root aria-label="Apples">
        <CheckboxGroup.Item value="fuji" ref={ref} mt="2" className="mine" id="fuji">
          Fuji
        </CheckboxGroup.Item>
        <CheckboxGroup.Item value="gala" aria-label="Gala" className="bare" />
      </CheckboxGroup.Root>,
    );
    const fuji = screen.getByRole('checkbox', { name: 'Fuji' });
    expect(ref.current).toBe(fuji);
    // The `id` is the checkbox's own, so `<label htmlFor>` ticks it.
    expect(fuji.id).toBe('fuji');
    expect(fuji.closest('label')?.className).toBe(
      'st-Text st-r-size-2 st-r-mt-2 st-CheckboxGroupItem mine',
    );
    const gala = screen.getByRole('checkbox', { name: 'Gala' });
    expect(gala.closest('label')).toBeNull();
    expect(gala.className).toBe(
      'st-BaseCheckbox st-CheckboxGroupItemCheckbox st-variant-surface st-r-size-2 bare',
    );
  });

  it('ticks every item from a parent checkbox, and shows a dash for some', () => {
    render(
      <CheckboxGroup.Root aria-label="Apples" allValues={[...apples]} defaultValue={['fuji']}>
        <CheckboxGroup.Item parent>All apples</CheckboxGroup.Item>
        <CheckboxGroup.Item value="fuji">Fuji</CheckboxGroup.Item>
        <CheckboxGroup.Item value="gala">Gala</CheckboxGroup.Item>
        <CheckboxGroup.Item value="granny">Granny Smith</CheckboxGroup.Item>
      </CheckboxGroup.Root>,
    );
    const all = screen.getByRole('checkbox', { name: 'All apples' });
    expect(all.getAttribute('aria-checked')).toBe('mixed');
    fireEvent.click(all);
    for (const checkbox of screen.getAllByRole('checkbox')) {
      expect(checkbox.getAttribute('aria-checked')).toBe('true');
    }
  });

  it('keeps each item named by its own label inside a Field', () => {
    render(
      <Field.Root>
        <Field.Label>Apples</Field.Label>
        <CheckboxGroup.Root>
          <CheckboxGroup.Item value="fuji">Fuji</CheckboxGroup.Item>
        </CheckboxGroup.Root>
      </Field.Root>,
    );
    expect(screen.getByRole('group', { name: 'Apples' })).toBeDefined();
    expect(screen.getByRole('checkbox', { name: 'Fuji' })).toBeDefined();
  });

  it('needs a root', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<CheckboxGroup.Item value="fuji">Fuji</CheckboxGroup.Item>)).toThrow(
      'CheckboxGroup.Item must be inside a CheckboxGroup.Root.',
    );
    vi.restoreAllMocks();
  });
});

describe('CheckboxGroup styles', () => {
  let removeStyles: () => void;
  beforeAll(() => {
    removeStyles = addStyles();
  });
  afterAll(() => {
    removeStyles();
  });

  it('turns the items red in a failing Field, which marks the group rather than the items', () => {
    // The test CSS has no colour scales; this stands in for the red one.
    render(
      <div style={{ '--red-8': 'red' } as React.CSSProperties}>
        <Field.Root invalid>
          <Apples />
        </Field.Root>
      </div>,
    );
    const fuji = screen.getByRole('checkbox', { name: 'Fuji' });
    expect(fuji.hasAttribute('data-invalid')).toBe(false);
    expect(getComputedStyle(fuji).getPropertyValue('--checkbox-focus-color')).toBe('red');
  });
});
