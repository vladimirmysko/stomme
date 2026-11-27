import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

import { addStyles } from '../../test/styles';
import { Field } from '../field';
import { Text } from '../text/text';
import { Switch } from './switch';

afterEach(cleanup);

describe('Switch', () => {
  it('renders an unchecked surface size 2 switch with a thumb, and a hidden input beside it', () => {
    const { container } = render(<Switch aria-label="Wi-Fi" />);
    const control = screen.getByRole('switch', { name: 'Wi-Fi' });
    expect(control.tagName).toBe('BUTTON');
    expect(control.className).toBe('st-SwitchRoot st-variant-surface st-r-size-2');
    expect(control.getAttribute('aria-checked')).toBe('false');
    expect(control.hasAttribute('data-unchecked')).toBe(true);
    const thumb = control.querySelector('.st-SwitchThumb');
    expect(thumb?.hasAttribute('data-unchecked')).toBe(true);
    expect(container.querySelector('input[type="checkbox"]')?.getAttribute('aria-hidden')).toBe(
      'true',
    );
  });

  it('maps size, variant, colour, contrast, radius, margins and className', () => {
    render(
      <Switch
        aria-label="Wi-Fi"
        size={{ initial: '1', md: '3' }}
        variant="soft"
        color="crimson"
        highContrast
        radius="none"
        mt="2"
        className="mine"
      />,
    );
    const control = screen.getByRole('switch');
    expect(control.className).toBe(
      'st-SwitchRoot st-variant-soft st-high-contrast st-r-size-1 md:st-r-size-3 st-r-mt-2 mine',
    );
    expect(control.dataset.accentColor).toBe('crimson');
    expect(control.dataset.radius).toBe('none');
  });

  it('turns on with a click, thumb included', () => {
    const onCheckedChange = vi.fn();
    render(<Switch aria-label="Wi-Fi" onCheckedChange={onCheckedChange} />);
    const control = screen.getByRole('switch');
    fireEvent.click(control);
    expect(onCheckedChange).toHaveBeenCalledWith(true, expect.anything());
    expect(control.getAttribute('aria-checked')).toBe('true');
    expect(control.hasAttribute('data-checked')).toBe(true);
    expect(control.querySelector('.st-SwitchThumb')?.hasAttribute('data-checked')).toBe(true);
  });

  it('is named and turned on by a label around it', () => {
    render(
      <Text render={<label />} size="2">
        <Switch /> Wi-Fi
      </Text>,
    );
    const control = screen.getByRole('switch', { name: 'Wi-Fi' });
    fireEvent.click(screen.getByText('Wi-Fi'));
    expect(control.getAttribute('aria-checked')).toBe('true');
  });

  it('submits its value under its name', () => {
    const { container } = render(<Switch name="wifi" value="yes" defaultChecked />);
    const input = container.querySelector('input[type="checkbox"]') as HTMLInputElement;
    expect(input.name).toBe('wifi');
    expect(input.value).toBe('yes');
    expect(input.checked).toBe(true);
  });

  it('gives ref, render and other props to the root, and keeps className functions', () => {
    const ref = React.createRef<HTMLElement>();
    render(
      <Switch
        ref={ref}
        id="wifi"
        aria-label="Wi-Fi"
        defaultChecked
        className={(state) => (state.checked ? 'on' : 'off')}
      />,
    );
    const control = screen.getByRole('switch');
    expect(ref.current).toBe(control);
    expect(control.className).toBe('st-SwitchRoot st-variant-surface st-r-size-2 on');
  });

  it('is disabled and labelled through a Field', () => {
    render(
      <Field.Root disabled>
        <Field.Label>
          <Switch /> Wi-Fi
        </Field.Label>
      </Field.Root>,
    );
    const control = screen.getByRole('switch', { name: 'Wi-Fi' });
    expect(control.hasAttribute('data-disabled')).toBe(true);
    expect(control.querySelector('.st-SwitchThumb')?.hasAttribute('data-disabled')).toBe(true);
    fireEvent.click(control);
    expect(control.getAttribute('aria-checked')).toBe('false');
  });
});

describe('Switch sizes', () => {
  let removeStyles: () => void;
  beforeAll(() => {
    removeStyles = addStyles();
  });
  afterAll(() => {
    removeStyles();
  });

  it('are as tall as the track alone, and as the line in a Text', () => {
    const { container } = render(
      <div className="stomme">
        <Switch aria-label="Alone" size="1" />
        <Text size="3">
          <Switch aria-label="In text" size="1" />
        </Text>
      </div>,
    );
    const [alone, inText] = container.querySelectorAll<HTMLElement>('.st-SwitchRoot');
    if (!alone || !inText) throw new Error('expected two switches');
    expect(getComputedStyle(alone).height).toBe('16px');
    expect(getComputedStyle(inText).height).toBe('24px');
  });

  it('size the thumb 1px inside the track', () => {
    const { container } = render(
      <div className="stomme">
        {(['1', '2', '3'] as const).map((size) => (
          <Switch key={size} aria-label={size} size={size} />
        ))}
      </div>,
    );
    const widths = [...container.querySelectorAll<HTMLElement>('.st-SwitchThumb')].map(
      (thumb) => getComputedStyle(thumb).width,
    );
    expect(widths).toEqual(['14px', '18px', '22px']);
  });
});

describe('Switch direction', () => {
  let removeStyles: () => void;
  beforeAll(() => {
    removeStyles = addStyles();
  });
  afterAll(() => {
    removeStyles();
  });

  it('is mirrored under the nearest dir="rtl", and not otherwise', () => {
    render(
      <div className="stomme">
        <Switch aria-label="Default" />
        <div dir="rtl">
          <Switch aria-label="Right to left" />
          <div dir="ltr">
            <Switch aria-label="Left to right" />
          </div>
        </div>
      </div>,
    );
    const scale = (name: string) => getComputedStyle(screen.getByRole('switch', { name })).scale;
    expect(scale('Default')).toBe('1');
    expect(scale('Right to left')).toBe('-1 1');
    expect(scale('Left to right')).toBe('1');
  });
});
