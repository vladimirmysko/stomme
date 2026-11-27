import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

import { addStyles } from '../../test/styles';
import { Field } from '../field';
import { RadioGroup } from '../radio-group';
import { Text } from '../text/text';
import { Radio } from './radio';

afterEach(cleanup);

describe('Radio', () => {
  it('renders an unchecked surface size 2 radio, with a hidden input beside it', () => {
    const { container } = render(
      <RadioGroup.Root aria-label="Plan">
        <Radio value="free" aria-label="Free" />
      </RadioGroup.Root>,
    );
    const radio = screen.getByRole('radio', { name: 'Free' });
    expect(radio.tagName).toBe('BUTTON');
    expect(radio.className).toBe('st-BaseRadio st-Radio st-variant-surface st-r-size-2');
    expect(radio.getAttribute('aria-checked')).toBe('false');
    expect(radio.hasAttribute('data-unchecked')).toBe(true);
    expect(radio.childElementCount).toBe(0);
    expect(container.querySelector('input[type="radio"]')?.getAttribute('aria-hidden')).toBe(
      'true',
    );
  });

  it('maps size, variant, colour, contrast, margins and className', () => {
    render(
      <RadioGroup.Root aria-label="Plan">
        <Radio
          value="free"
          aria-label="Free"
          size={{ initial: '1', md: '3' }}
          variant="soft"
          color="crimson"
          highContrast
          mt="2"
          className="mine"
        />
      </RadioGroup.Root>,
    );
    const radio = screen.getByRole('radio');
    expect(radio.className).toBe(
      'st-BaseRadio st-Radio st-variant-soft st-high-contrast st-r-size-1 md:st-r-size-3 st-r-mt-2 mine',
    );
    expect(radio.dataset.accentColor).toBe('crimson');
  });

  it('checks on a click, by the radio or its label, and the group holds the value', () => {
    const onValueChange = vi.fn();
    render(
      <RadioGroup.Root aria-label="Plan" defaultValue="free" onValueChange={onValueChange}>
        <Text render={<label />} size="2">
          <Radio value="free" /> Free
        </Text>
        <Text render={<label />} size="2">
          <Radio value="pro" /> Pro
        </Text>
      </RadioGroup.Root>,
    );
    const free = screen.getByRole('radio', { name: 'Free' });
    const pro = screen.getByRole('radio', { name: 'Pro' });
    expect(free.hasAttribute('data-checked')).toBe(true);
    fireEvent.click(pro);
    expect(onValueChange).toHaveBeenLastCalledWith('pro', expect.anything());
    expect(pro.getAttribute('aria-checked')).toBe('true');
    expect(free.getAttribute('aria-checked')).toBe('false');
    fireEvent.click(screen.getByText('Free'));
    expect(free.getAttribute('aria-checked')).toBe('true');
  });

  it('gives ref, render and other props to the root, and keeps className functions', () => {
    const ref = React.createRef<HTMLElement>();
    render(
      <RadioGroup.Root aria-label="Plan" defaultValue="free">
        <Radio
          ref={ref}
          value="free"
          aria-label="Free"
          className={(state) => (state.checked ? 'on' : 'off')}
        />
      </RadioGroup.Root>,
    );
    const radio = screen.getByRole('radio');
    expect(ref.current).toBe(radio);
    expect(radio.className).toBe('st-BaseRadio st-Radio st-variant-surface st-r-size-2 on');
  });

  it('is disabled by its group or a Field', () => {
    render(
      <Field.Root disabled>
        <RadioGroup.Root aria-label="Plan">
          <Radio value="free" aria-label="Free" />
        </RadioGroup.Root>
      </Field.Root>,
    );
    const radio = screen.getByRole('radio');
    expect(radio.hasAttribute('data-disabled')).toBe(true);
    fireEvent.click(radio);
    expect(radio.getAttribute('aria-checked')).toBe('false');
  });
});

describe('Radio sizes', () => {
  let removeStyles: () => void;
  beforeAll(() => {
    removeStyles = addStyles();
  });
  afterAll(() => {
    removeStyles();
  });

  it('are as tall as the circle alone, and as the line in a Text', () => {
    const { container } = render(
      <RadioGroup.Root className="stomme" aria-label="Plan">
        <Radio value="alone" aria-label="Alone" size="3" />
        <Text size="3">
          <Radio value="in-text" aria-label="In text" size="1" />
        </Text>
      </RadioGroup.Root>,
    );
    const [alone, inText] = container.querySelectorAll<HTMLElement>('.st-BaseRadio');
    if (!alone || !inText) throw new Error('expected two radios');
    expect(getComputedStyle(alone).height).toBe('20px');
    expect(getComputedStyle(inText).height).toBe('24px');
  });

  it('turn red in a failing Field, which marks the group rather than the radio', () => {
    // The test CSS has no colour scales; this stands in for the red one.
    render(
      <div style={{ '--red-8': 'red' } as React.CSSProperties}>
        <Field.Root invalid>
          <RadioGroup.Root aria-label="Plan">
            <Radio value="free" aria-label="Free" />
          </RadioGroup.Root>
        </Field.Root>
      </div>,
    );
    const radio = screen.getByRole('radio');
    expect(radio.hasAttribute('data-invalid')).toBe(false);
    expect(getComputedStyle(radio).getPropertyValue('--radio-focus-color')).toBe('red');
  });
});
