import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Field } from '../field';
import { RadioGroup } from '.';

afterEach(cleanup);

function Apples(props: RadioGroup.RootProps<string>) {
  return (
    <RadioGroup.Root aria-label="Apple" {...props}>
      <RadioGroup.Item value="fuji">Fuji</RadioGroup.Item>
      <RadioGroup.Item value="gala">Gala</RadioGroup.Item>
      <RadioGroup.Item value="granny">Granny Smith</RadioGroup.Item>
    </RadioGroup.Root>
  );
}

describe('RadioGroup', () => {
  it('renders a radio group of labelled radios', () => {
    render(<Apples defaultValue="gala" />);
    const group = screen.getByRole('radiogroup', { name: 'Apple' });
    expect(group.className).toBe('st-RadioGroupRoot');
    const gala = screen.getByRole('radio', { name: 'Gala' });
    expect(gala.getAttribute('aria-checked')).toBe('true');
    expect(gala.className).toBe(
      'st-BaseRadio st-RadioGroupItemRadio st-variant-surface st-r-size-2',
    );
    const label = gala.closest('label');
    expect(label?.className).toBe('st-Text st-r-size-2 st-RadioGroupItem');
    expect(label?.querySelector('.st-RadioGroupItemInner')?.textContent).toBe('Gala');
  });

  it('changes its value as items are checked, by the radio or the label', () => {
    const onValueChange = vi.fn();
    render(<Apples onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole('radio', { name: 'Fuji' }));
    expect(onValueChange).toHaveBeenLastCalledWith('fuji', expect.anything());
    fireEvent.click(screen.getByText('Granny Smith'));
    expect(onValueChange).toHaveBeenLastCalledWith('granny', expect.anything());
    expect(screen.getByRole('radio', { name: 'Granny Smith' }).getAttribute('aria-checked')).toBe(
      'true',
    );
    expect(screen.getByRole('radio', { name: 'Fuji' }).getAttribute('aria-checked')).toBe('false');
  });

  it('is one tab stop: the checked radio', () => {
    render(<Apples defaultValue="gala" />);
    const tabStops = screen.getAllByRole('radio').map((radio) => radio.tabIndex);
    expect(tabStops).toEqual([-1, 0, -1]);
  });

  it('gives every item the root’s look', () => {
    render(
      <Apples size={{ initial: '1', md: '3' }} variant="classic" color="grass" highContrast />,
    );
    const fuji = screen.getByRole('radio', { name: 'Fuji' });
    expect(fuji.className).toBe(
      'st-BaseRadio st-RadioGroupItemRadio st-variant-classic st-high-contrast st-r-size-1 md:st-r-size-3',
    );
    expect(fuji.dataset.accentColor).toBe('grass');
    expect(fuji.closest('label')?.className).toBe(
      'st-Text st-r-size-1 md:st-r-size-3 st-RadioGroupItem',
    );
  });

  it('names every input after the group, and submits the checked value', () => {
    const { container } = render(<Apples name="apple" defaultValue="fuji" />);
    const inputs = [...container.querySelectorAll<HTMLInputElement>('input[type="radio"]')];
    expect(inputs.map((input) => input.name)).toEqual(['apple', 'apple', 'apple']);
    expect(inputs.filter((input) => input.checked).map((input) => input.value)).toEqual(['fuji']);
  });

  it('disables every item', () => {
    render(<Apples disabled />);
    for (const radio of screen.getAllByRole('radio')) {
      expect(radio.hasAttribute('data-disabled')).toBe(true);
    }
  });

  it('puts className, style and margins on the label, the rest on the radio', () => {
    const ref = React.createRef<HTMLElement>();
    render(
      <RadioGroup.Root aria-label="Apple">
        <RadioGroup.Item value="fuji" ref={ref} mt="2" className="mine" id="fuji">
          Fuji
        </RadioGroup.Item>
        <RadioGroup.Item value="gala" aria-label="Gala" className="bare" />
      </RadioGroup.Root>,
    );
    const fuji = screen.getByRole('radio', { name: 'Fuji' });
    expect(ref.current).toBe(fuji);
    // As in Base UI, the `id` is the hidden input's, so `<label htmlFor>` checks it.
    expect(fuji.parentElement?.querySelector('input')?.id).toBe('fuji');
    expect(fuji.closest('label')?.className).toBe(
      'st-Text st-r-size-2 st-r-mt-2 st-RadioGroupItem mine',
    );
    const gala = screen.getByRole('radio', { name: 'Gala' });
    expect(gala.closest('label')).toBeNull();
    expect(gala.className).toBe(
      'st-BaseRadio st-RadioGroupItemRadio st-variant-surface st-r-size-2 bare',
    );
  });

  it('keeps each item named by its own label inside a Field', () => {
    render(
      <Field.Root>
        <Field.Label>Apple</Field.Label>
        <RadioGroup.Root>
          <RadioGroup.Item value="fuji">Fuji</RadioGroup.Item>
        </RadioGroup.Root>
      </Field.Root>,
    );
    expect(screen.getByRole('radiogroup', { name: 'Apple' })).toBeDefined();
    expect(screen.getByRole('radio', { name: 'Fuji' })).toBeDefined();
  });

  it('needs a root', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<RadioGroup.Item value="fuji">Fuji</RadioGroup.Item>)).toThrow(
      'RadioGroup.Item must be inside a RadioGroup.Root.',
    );
    vi.restoreAllMocks();
  });
});
