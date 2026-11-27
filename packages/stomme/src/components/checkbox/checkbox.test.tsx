import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

import { addStyles } from '../../test/styles';
import { Field } from '../field';
import { Text } from '../text/text';
import { Checkbox } from './checkbox';

afterEach(cleanup);

/** The path of the indicator's mark: a tick starts at x 8.5, a dash at x 0.75. */
function mark(checkbox: HTMLElement): string | undefined {
  return checkbox.querySelector('.st-BaseCheckboxIndicator path')?.getAttribute('d')?.slice(0, 5);
}

describe('Checkbox', () => {
  it('renders an unticked surface size 2 checkbox, with a hidden input beside it', () => {
    const { container } = render(<Checkbox aria-label="Agree" />);
    const checkbox = screen.getByRole('checkbox', { name: 'Agree' });
    expect(checkbox.tagName).toBe('BUTTON');
    expect(checkbox.className).toBe('st-BaseCheckbox st-Checkbox st-variant-surface st-r-size-2');
    expect(checkbox.getAttribute('aria-checked')).toBe('false');
    expect(checkbox.hasAttribute('data-unchecked')).toBe(true);
    expect(checkbox.querySelector('.st-BaseCheckboxIndicator')).toBeNull();
    expect(container.querySelector('input[type="checkbox"]')?.getAttribute('aria-hidden')).toBe(
      'true',
    );
  });

  it('maps size, variant, colour, contrast, margins and className', () => {
    render(
      <Checkbox
        aria-label="Agree"
        size={{ initial: '1', md: '3' }}
        variant="soft"
        color="crimson"
        highContrast
        mt="2"
        className="mine"
      />,
    );
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox.className).toBe(
      'st-BaseCheckbox st-Checkbox st-variant-soft st-high-contrast st-r-size-1 md:st-r-size-3 st-r-mt-2 mine',
    );
    expect(checkbox.dataset.accentColor).toBe('crimson');
  });

  it('ticks on a click and shows the tick', () => {
    const onCheckedChange = vi.fn();
    render(<Checkbox aria-label="Agree" onCheckedChange={onCheckedChange} />);
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    expect(onCheckedChange).toHaveBeenCalledWith(true, expect.anything());
    expect(checkbox.getAttribute('aria-checked')).toBe('true');
    expect(checkbox.hasAttribute('data-checked')).toBe(true);
    expect(mark(checkbox)).toBe('M8.53');
  });

  it('shows a dash when indeterminate', () => {
    render(<Checkbox aria-label="All" checked="indeterminate" />);
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox.getAttribute('aria-checked')).toBe('mixed');
    expect(checkbox.hasAttribute('data-indeterminate')).toBe(true);
    expect(mark(checkbox)).toBe('M0.75');
  });

  it('is named and ticked by a label around it', () => {
    render(
      <Text render={<label />} size="2">
        <Checkbox defaultChecked={false} /> Agree to terms
      </Text>,
    );
    const checkbox = screen.getByRole('checkbox', { name: 'Agree to terms' });
    fireEvent.click(screen.getByText('Agree to terms'));
    expect(checkbox.getAttribute('aria-checked')).toBe('true');
  });

  it('submits its value under its name', () => {
    const { container } = render(<Checkbox name="terms" value="yes" defaultChecked />);
    const input = container.querySelector('input[type="checkbox"]') as HTMLInputElement;
    expect(input.name).toBe('terms');
    expect(input.value).toBe('yes');
    expect(input.checked).toBe(true);
  });

  it('gives ref, render and other props to the root, and keeps className functions', () => {
    const ref = React.createRef<HTMLElement>();
    render(
      <Checkbox
        ref={ref}
        id="agree"
        aria-label="Agree"
        defaultChecked
        className={(state) => (state.checked ? 'on' : 'off')}
      />,
    );
    const checkbox = screen.getByRole('checkbox');
    expect(ref.current).toBe(checkbox);
    expect(checkbox.className).toBe(
      'st-BaseCheckbox st-Checkbox st-variant-surface st-r-size-2 on',
    );
  });

  it('is disabled and labelled through a Field', () => {
    render(
      <Field.Root disabled>
        <Field.Label>
          <Checkbox /> Agree
        </Field.Label>
      </Field.Root>,
    );
    const checkbox = screen.getByRole('checkbox', { name: 'Agree' });
    expect(checkbox.hasAttribute('data-disabled')).toBe(true);
    fireEvent.click(checkbox);
    expect(checkbox.getAttribute('aria-checked')).toBe('false');
  });
});

describe('Checkbox sizes', () => {
  let removeStyles: () => void;
  beforeAll(() => {
    removeStyles = addStyles();
  });
  afterAll(() => {
    removeStyles();
  });

  it('are as tall as the box alone, and as the line in a Text', () => {
    const { container } = render(
      <div className="stomme">
        <Checkbox aria-label="Alone" size="3" />
        <Text size="3">
          <Checkbox aria-label="In text" size="1" />
        </Text>
      </div>,
    );
    const [alone, inText] = container.querySelectorAll<HTMLElement>('.st-BaseCheckbox');
    if (!alone || !inText) throw new Error('expected two checkboxes');
    expect(getComputedStyle(alone).height).toBe('20px');
    expect(getComputedStyle(inText).height).toBe('24px');
  });
});
