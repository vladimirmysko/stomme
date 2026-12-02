import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Field } from '../field';
import { TextArea } from '.';

afterEach(cleanup);

function box(textarea: HTMLElement): HTMLElement {
  const parent = textarea.parentElement;
  if (!parent) throw new Error('the textarea has no box');
  return parent;
}

describe('TextArea', () => {
  it('renders a surface size 2 box around a textarea', () => {
    render(<TextArea placeholder="Feedback" />);
    const textarea = screen.getByPlaceholderText('Feedback');
    expect(textarea.tagName).toBe('TEXTAREA');
    expect(textarea.className).toBe('st-TextAreaInput');
    expect(box(textarea).className).toBe('st-TextAreaRoot st-variant-surface st-r-size-2');
    expect(box(textarea).hasAttribute('data-accent-color')).toBe(false);
    expect(box(textarea).hasAttribute('data-radius')).toBe(false);
  });

  it('puts the box props on the box and the rest on the textarea', () => {
    const ref = React.createRef<HTMLTextAreaElement>();
    render(
      <TextArea
        ref={ref}
        size={{ initial: '1', md: '3' }}
        variant="soft"
        color="crimson"
        radius="full"
        resize={{ initial: 'none', sm: 'vertical' }}
        mt="2"
        className="mine"
        style={{ height: 120 }}
        name="bio"
        rows={4}
        aria-label="Bio"
      />,
    );
    const textarea = screen.getByRole('textbox', { name: 'Bio' });
    expect(ref.current).toBe(textarea);
    expect(textarea.getAttribute('name')).toBe('bio');
    expect(textarea.getAttribute('rows')).toBe('4');
    expect(textarea.hasAttribute('style')).toBe(false);
    const control = box(textarea);
    expect(control.className).toBe(
      'st-TextAreaRoot st-variant-soft st-r-size-1 md:st-r-size-3 st-r-resize-none sm:st-r-resize-vertical st-r-mt-2 mine',
    );
    expect(control.dataset.accentColor).toBe('crimson');
    expect(control.dataset.radius).toBe('full');
    expect(control.style.height).toBe('120px');
  });

  it('calls onValueChange with the value', () => {
    const onValueChange = vi.fn();
    render(<TextArea aria-label="Bio" onValueChange={onValueChange} />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Hello\nworld' } });
    expect(onValueChange).toHaveBeenCalledWith('Hello\nworld', expect.anything());
  });

  it('renders another textarea through render, keeping its class', () => {
    render(<TextArea aria-label="Bio" render={<textarea data-custom="" />} />);
    const textarea = screen.getByRole('textbox');
    expect(textarea.tagName).toBe('TEXTAREA');
    expect(textarea.hasAttribute('data-custom')).toBe(true);
    expect(textarea.className).toBe('st-TextAreaInput');
  });

  it('is labelled, described and validated in a Field', async () => {
    render(
      <Field.Root validationMode="onBlur">
        <Field.Label>Bio</Field.Label>
        <TextArea required />
        <Field.Description>A sentence or two</Field.Description>
        <Field.Error match="valueMissing">Please write something</Field.Error>
      </Field.Root>,
    );
    const textarea = screen.getByRole('textbox', { name: 'Bio' });
    expect(textarea.tagName).toBe('TEXTAREA');
    expect(textarea.getAttribute('aria-describedby')).toBe(
      screen.getByText('A sentence or two').id,
    );
    // Base UI skips a field left pristine, so type and clear it first.
    act(() => {
      textarea.focus();
    });
    fireEvent.change(textarea, { target: { value: 'Hi' } });
    fireEvent.change(textarea, { target: { value: '' } });
    act(() => {
      textarea.blur();
    });
    await screen.findByText('Please write something');
    await waitFor(() => {
      expect(textarea.hasAttribute('data-invalid')).toBe(true);
    });
  });

  it('takes the Field’s disabled state', () => {
    render(
      <Field.Root disabled>
        <TextArea aria-label="Bio" />
      </Field.Root>,
    );
    const textarea = screen.getByRole<HTMLTextAreaElement>('textbox');
    expect(textarea.disabled).toBe(true);
    expect(textarea.hasAttribute('data-disabled')).toBe(true);
  });
});
