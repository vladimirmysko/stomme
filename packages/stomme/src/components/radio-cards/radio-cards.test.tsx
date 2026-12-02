import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

import { addStyles } from '../../test/styles';
import { RadioCards } from '.';

afterEach(cleanup);

function Specs(props: RadioCards.RootProps<string>) {
  return (
    <RadioCards.Root aria-label="Specs" {...props}>
      <RadioCards.Item value="8">8-core CPU</RadioCards.Item>
      <RadioCards.Item value="16">
        <span>16-core CPU</span>
      </RadioCards.Item>
    </RadioCards.Root>
  );
}

describe('RadioCards', () => {
  it('renders a grid of cards, each a radio', () => {
    render(<Specs defaultValue="16" />);
    const group = screen.getByRole('radiogroup', { name: 'Specs' });
    expect(group.className).toBe(
      'st-Grid st-RadioCardsRoot st-variant-surface st-r-size-2 st-r-gtc st-r-gap-4',
    );
    expect(group.style.getPropertyValue('--st-gtc')).toBe('repeat(auto-fit, minmax(160px, 1fr))');
    const card = screen.getByRole('radio', { name: '16-core CPU' });
    expect(card.tagName).toBe('SPAN');
    expect(card.className).toBe('st-BaseCard st-RadioCardsItem');
    expect(card.getAttribute('aria-checked')).toBe('true');
    expect(card.hasAttribute('data-checked')).toBe(true);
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
    const group = screen.getByRole('radiogroup');
    expect(group.className).toBe(
      'st-Grid st-RadioCardsRoot st-variant-classic st-high-contrast st-r-size-1 lg:st-r-size-3 st-r-gtc-2 st-r-gap-3 st-r-mt-4 mine',
    );
    expect(group.dataset.accentColor).toBe('cyan');
  });

  it('checks a card pressed anywhere, and submits its value', () => {
    const onValueChange = vi.fn();
    const { container } = render(<Specs onValueChange={onValueChange} name="cpu" />);
    fireEvent.click(screen.getByText('16-core CPU'));
    expect(onValueChange).toHaveBeenLastCalledWith('16', expect.anything());
    expect(screen.getByRole('radio', { name: '16-core CPU' }).getAttribute('aria-checked')).toBe(
      'true',
    );
    const checked = container.querySelector<HTMLInputElement>('input[type="radio"]:checked');
    expect(checked?.name).toBe('cpu');
    expect(checked?.value).toBe('16');
  });

  it('gives ref, className, style, margins and the rest to the card', () => {
    const ref = React.createRef<HTMLElement>();
    render(
      <RadioCards.Root aria-label="Specs">
        <RadioCards.Item value="8" ref={ref} disabled mb="2" className="mine" style={{ order: 1 }}>
          8-core CPU
        </RadioCards.Item>
      </RadioCards.Root>,
    );
    const card = screen.getByRole('radio', { name: '8-core CPU' });
    expect(ref.current).toBe(card);
    expect(card.hasAttribute('data-disabled')).toBe(true);
    expect(card.className).toBe('st-BaseCard st-RadioCardsItem st-r-mb-2 mine');
    expect(card.style.order).toBe('1');
  });

  it('needs a root', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<RadioCards.Item value="8">8-core CPU</RadioCards.Item>)).toThrow(
      'RadioCards.Item must be inside a RadioCards.Root.',
    );
    vi.restoreAllMocks();
  });
});

describe('RadioCards sizes', () => {
  let removeStyles: () => void;
  beforeAll(() => {
    removeStyles = addStyles();
  });
  afterAll(() => {
    removeStyles();
  });

  it('pad the card evenly', () => {
    render(
      <div className="stomme">
        <Specs size="3" />
      </div>,
    );
    const style = getComputedStyle(screen.getByRole('radio', { name: '8-core CPU' }));
    // `--space-5` (24px) / 1.2 and `--space-5`.
    expect(style.paddingTop).toBe('20px');
    expect(style.paddingInlineStart).toBe('24px');
    expect(style.paddingInlineEnd).toBe('24px');
  });
});
