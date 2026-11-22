import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

import { addStyles } from '../../test/styles';
import { CheckboxCards } from '.';

afterEach(cleanup);

function Specs(props: CheckboxCards.RootProps) {
  return (
    <CheckboxCards.Root aria-label="Specs" {...props}>
      <CheckboxCards.Item value="a">A1 Keyboard</CheckboxCards.Item>
      <CheckboxCards.Item value="b">
        <span>Pro Mouse</span>
      </CheckboxCards.Item>
    </CheckboxCards.Root>
  );
}

describe('CheckboxCards', () => {
  it('renders a grid of cards, each with a checkbox at the end', () => {
    render(<Specs defaultValue={['b']} />);
    const group = screen.getByRole('group', { name: 'Specs' });
    expect(group.className).toBe(
      'st-Grid st-CheckboxCardsRoot st-variant-surface st-r-size-2 st-r-gtc st-r-gap-4',
    );
    expect(group.style.getPropertyValue('--st-gtc')).toBe('repeat(auto-fit, minmax(200px, 1fr))');
    const mouse = screen.getByRole('checkbox', { name: 'Pro Mouse' });
    expect(mouse.getAttribute('aria-checked')).toBe('true');
    expect(mouse.className).toBe(
      'st-BaseCheckbox st-CheckboxCardsCheckbox st-variant-surface st-r-size-2',
    );
    const card = mouse.closest('label');
    expect(card?.className).toBe('st-BaseCard st-CheckboxCardsItem');
    expect(card?.lastElementChild).toBe(mouse.nextElementSibling);
  });

  it('maps the root’s props', () => {
    render(
      <Specs
        size={{ initial: '1', lg: '3' }}
        variant="classic"
        color="cyan"
        highContrast
        columns="2"
        gap="3"
        mt="4"
        className="mine"
      />,
    );
    const group = screen.getByRole('group');
    expect(group.className).toBe(
      'st-Grid st-CheckboxCardsRoot st-variant-classic st-r-size-1 lg:st-r-size-3 st-r-gtc-2 st-r-gap-3 st-r-mt-4 mine',
    );
    expect(group.dataset.accentColor).toBe('cyan');
    expect(screen.getByRole('checkbox', { name: 'A1 Keyboard' }).className).toBe(
      'st-BaseCheckbox st-CheckboxCardsCheckbox st-variant-surface st-high-contrast st-r-size-1 lg:st-r-size-3',
    );
  });

  it('ticks a card pressed anywhere', () => {
    const onValueChange = vi.fn();
    render(<Specs onValueChange={onValueChange} name="specs" />);
    fireEvent.click(screen.getByText('Pro Mouse'));
    expect(onValueChange).toHaveBeenLastCalledWith(['b'], expect.anything());
    expect(screen.getByRole('checkbox', { name: 'Pro Mouse' }).getAttribute('aria-checked')).toBe(
      'true',
    );
  });

  it('puts className, style and margins on the card, the rest on the checkbox', () => {
    const ref = React.createRef<HTMLElement>();
    render(
      <CheckboxCards.Root aria-label="Specs" name="specs">
        <CheckboxCards.Item
          value="a"
          ref={ref}
          disabled
          mb="2"
          className="mine"
          style={{ order: 1 }}
        >
          Keyboard
        </CheckboxCards.Item>
      </CheckboxCards.Root>,
    );
    const checkbox = screen.getByRole('checkbox', { name: 'Keyboard' });
    expect(ref.current).toBe(checkbox);
    expect(checkbox.hasAttribute('data-disabled')).toBe(true);
    const card = checkbox.closest('label');
    expect(card?.className).toBe('st-BaseCard st-CheckboxCardsItem st-r-mb-2 mine');
    expect(card?.style.order).toBe('1');
    expect(card?.querySelector('input')?.name).toBe('specs');
  });
});

describe('CheckboxCards sizes', () => {
  let removeStyles: () => void;
  beforeAll(() => {
    removeStyles = addStyles();
  });
  afterAll(() => {
    removeStyles();
  });

  it('pad the card and leave room for the checkbox at the end', () => {
    render(
      <div className="stomme">
        <Specs size="2" />
      </div>,
    );
    const card = screen.getByText('A1 Keyboard').closest('label') as HTMLElement;
    const style = getComputedStyle(card);
    expect(style.paddingTop).toBe('14px');
    expect(style.paddingInlineStart).toBe('16px');
    // 16px on each side of the 16px checkbox.
    expect(style.paddingInlineEnd).toBe('48px');
  });
});
