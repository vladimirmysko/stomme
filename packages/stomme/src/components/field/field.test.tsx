import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { MagnifyingGlassIcon } from '../../icons';
import { Field } from '.';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function box(input: HTMLElement): HTMLElement {
  const parent = input.parentElement;
  if (!parent) throw new Error('the input has no box');
  return parent;
}

describe('Field.Control', () => {
  it('renders a surface size 2 box around an input', () => {
    render(<Field.Control placeholder="Search" />);
    const input = screen.getByPlaceholderText('Search');
    expect(input.tagName).toBe('INPUT');
    expect(input.className).toBe('st-FieldInput');
    expect(input.getAttribute('spellcheck')).toBe('false');
    expect(box(input).className).toBe('st-FieldControl st-variant-surface st-r-size-2');
    expect(box(input).hasAttribute('data-accent-color')).toBe(false);
    expect(box(input).hasAttribute('data-radius')).toBe(false);
  });

  it('puts the box props on the box and the rest on the input', () => {
    const ref = React.createRef<HTMLInputElement>();
    render(
      <Field.Control
        ref={ref}
        size={{ initial: '1', md: '3' }}
        variant="soft"
        color="crimson"
        radius="full"
        mt="2"
        ml="10px"
        className="mine"
        style={{ width: 200 }}
        type="email"
        name="email"
        spellCheck
        aria-label="Email"
      />,
    );
    const input = screen.getByRole('textbox', { name: 'Email' });
    expect(ref.current).toBe(input);
    expect(input.getAttribute('type')).toBe('email');
    expect(input.getAttribute('name')).toBe('email');
    expect(input.getAttribute('spellcheck')).toBe('true');
    expect(input.className).toBe('st-FieldInput');
    expect(input.hasAttribute('style')).toBe(false);
    const control = box(input);
    expect(control.className).toBe(
      'st-FieldControl st-variant-soft st-r-size-1 md:st-r-size-3 st-r-mt-2 st-r-ml mine',
    );
    expect(control.dataset.accentColor).toBe('crimson');
    expect(control.dataset.radius).toBe('full');
    expect(control.style.getPropertyValue('--st-ml')).toBe('10px');
    expect(control.style.width).toBe('200px');
  });

  it('calls onValueChange with the value', () => {
    const onValueChange = vi.fn();
    render(<Field.Control aria-label="Name" onValueChange={onValueChange} />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Ada' } });
    expect(onValueChange).toHaveBeenCalledWith('Ada', expect.anything());
  });

  it('renders another input through render, keeping its class', () => {
    render(<Field.Control aria-label="Name" render={<input data-custom="" />} />);
    const input = screen.getByRole('textbox');
    expect(input.hasAttribute('data-custom')).toBe(true);
    expect(input.className).toBe('st-FieldInput');
  });

  it('renders slots after the input', () => {
    render(
      <Field.Control aria-label="Search">
        <Field.Slot>
          <MagnifyingGlassIcon />
        </Field.Slot>
        <Field.Slot side="right" color="gray" px="1" gap="2">
          ⌘K
        </Field.Slot>
      </Field.Control>,
    );
    const control = box(screen.getByRole('textbox'));
    const [input, start, end] = Array.from(control.children);
    expect(input?.tagName).toBe('INPUT');
    expect(start?.className).toBe('st-FieldSlot');
    expect(start?.hasAttribute('data-side')).toBe(false);
    expect(start?.querySelector('svg')?.getAttribute('class')).toBe('st-Icon');
    expect(end?.className).toBe('st-FieldSlot st-r-gap-2 st-r-px-1');
    expect(end?.getAttribute('data-side')).toBe('right');
    expect(end?.getAttribute('data-accent-color')).toBe('gray');
  });

  it('focuses the input from a slot, caret at the start or the end', () => {
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
      callback(0);
      return 0;
    });
    render(
      <Field.Control aria-label="Search" defaultValue="query">
        <Field.Slot>start</Field.Slot>
        <Field.Slot>end</Field.Slot>
      </Field.Control>,
    );
    const input = screen.getByRole<HTMLInputElement>('textbox');

    fireEvent.pointerDown(screen.getByText('end'));
    expect(document.activeElement).toBe(input);
    expect(input.selectionStart).toBe(5);

    fireEvent.pointerDown(screen.getByText('start'));
    expect(input.selectionStart).toBe(0);
  });

  it('leaves presses on a button in a slot alone', () => {
    const raf = vi.spyOn(window, 'requestAnimationFrame');
    render(
      <Field.Control aria-label="Search">
        <Field.Slot>
          <button type="button">Clear</button>
        </Field.Slot>
      </Field.Control>,
    );
    fireEvent.pointerDown(screen.getByRole('button'));
    expect(raf).not.toHaveBeenCalled();
  });
});

describe('Field parts', () => {
  it('labels and describes the control', () => {
    render(
      <Field.Root>
        <Field.Label>Name</Field.Label>
        <Field.Control />
        <Field.Description>Visible on your profile</Field.Description>
      </Field.Root>,
    );
    const input = screen.getByRole('textbox', { name: 'Name' });
    const description = screen.getByText('Visible on your profile');
    expect(input.getAttribute('aria-describedby')).toBe(description.id);
    expect(description.tagName).toBe('P');
  });

  it('gives the root, label, description and error their classes', () => {
    render(
      <Field.Root mb="4" invalid>
        <Field.Label size="3" weight="bold">
          Name
        </Field.Label>
        <Field.Control />
        <Field.Description highContrast>Hint</Field.Description>
        <Field.Error match>Required</Field.Error>
      </Field.Root>,
    );
    const label = screen.getByText('Name');
    expect(label.closest('.st-FieldRoot')?.className).toBe('st-FieldRoot st-r-mb-4');
    expect(label.className).toBe('st-Text st-FieldLabel st-r-size-3 st-r-weight-bold');
    expect(screen.getByText('Hint').className).toBe(
      'st-Text st-FieldDescription st-high-contrast st-r-size-2',
    );
    const error = screen.getByText('Required');
    expect(error.className).toBe('st-Text st-FieldError st-r-size-2');
    expect(error.dataset.accentColor).toBe('red');
  });

  it('sets the gap between its parts, responsive or any length', () => {
    render(
      <>
        <Field.Root gap={{ initial: '2', md: '4' }} data-testid="steps">
          <Field.Control />
        </Field.Root>
        <Field.Root gap="10px" data-testid="length">
          <Field.Control />
        </Field.Root>
      </>,
    );
    expect(screen.getByTestId('steps').className).toBe('st-FieldRoot st-r-gap-2 md:st-r-gap-4');
    const length = screen.getByTestId('length');
    expect(length.className).toBe('st-FieldRoot st-r-gap');
    expect(length.style.getPropertyValue('--st-gap')).toBe('10px');
  });

  it('defaults the label to size 2, medium weight', () => {
    render(
      <Field.Root>
        <Field.Label>Name</Field.Label>
      </Field.Root>,
    );
    expect(screen.getByText('Name').className).toBe(
      'st-Text st-FieldLabel st-r-size-2 st-r-weight-medium',
    );
  });

  it('calls className and style functions with the state', () => {
    const className = vi.fn((state: { disabled: boolean }) => (state.disabled ? 'off' : 'on'));
    render(
      <Field.Root disabled className={className} style={() => ({ color: 'red' })}>
        <Field.Label className={(state) => (state.disabled ? 'label-off' : undefined)}>
          Name
        </Field.Label>
        <Field.Control />
      </Field.Root>,
    );
    const label = screen.getByText('Name');
    const root = label.parentElement;
    expect(className).toHaveBeenCalledWith(expect.objectContaining({ disabled: true }));
    expect(root?.className).toBe('st-FieldRoot off');
    expect(root?.style.color).toBe('red');
    expect(label.className).toContain('label-off');
  });

  it('disables the control from the root', () => {
    render(
      <Field.Root disabled>
        <Field.Label>Name</Field.Label>
        <Field.Control />
      </Field.Root>,
    );
    const input = screen.getByRole('textbox');
    expect(input.hasAttribute('disabled')).toBe(true);
    expect(input.hasAttribute('data-disabled')).toBe(true);
  });

  it('validates on blur and shows the matching error', async () => {
    render(
      <Field.Root validationMode="onBlur">
        <Field.Label>Name</Field.Label>
        <Field.Control required />
        <Field.Error match="valueMissing">Please enter your name</Field.Error>
      </Field.Root>,
    );
    const input = screen.getByRole('textbox');
    expect(screen.queryByText('Please enter your name')).toBeNull();
    // Base UI skips a field left pristine, so type and clear it first. Real
    // focus and blur, since React's onBlur listens to focusout.
    act(() => {
      input.focus();
    });
    fireEvent.change(input, { target: { value: 'Ada' } });
    fireEvent.change(input, { target: { value: '' } });
    act(() => {
      input.blur();
    });
    const error = await screen.findByText('Please enter your name');
    expect(error.className).toContain('st-FieldError');
    await waitFor(() => {
      expect(input.hasAttribute('data-invalid')).toBe(true);
    });
    expect(input.getAttribute('aria-invalid')).toBe('true');
  });

  it('exposes the validity through Field.Validity', () => {
    render(
      <Field.Root invalid>
        <Field.Control />
        <Field.Validity>
          {(validity) => <span>{validity.validity.valid === false ? 'invalid' : 'valid'}</span>}
        </Field.Validity>
      </Field.Root>,
    );
    expect(screen.getByText(/valid/)).toBeTruthy();
  });
});
