import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

import { addStyles, margins } from '../../test/styles';
import { Accordion } from '.';

afterEach(cleanup);

function Faq(props: Partial<Accordion.RootProps>) {
  return (
    <Accordion.Root {...props}>
      <Accordion.Item value="shipping">
        <Accordion.Header>
          <Accordion.Trigger>Shipping</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>Two to five days.</Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value="returns">
        <Accordion.Header>
          <Accordion.Trigger>Returns</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>Within thirty days.</Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
  );
}

function trigger(name: string): HTMLElement {
  return screen.getByRole('button', { name });
}

function root(): HTMLElement {
  const element = document.querySelector<HTMLElement>('.st-AccordionRoot');
  if (!element) throw new Error('No root');
  return element;
}

describe('Accordion', () => {
  it('renders the parts with their classes, the trigger in an h3, and closed items empty', () => {
    render(<Faq />);
    expect(root().className).toBe('st-AccordionRoot st-variant-ghost st-r-size-2');
    const shipping = trigger('Shipping');
    expect(shipping.className).toBe('st-AccordionTrigger');
    expect(shipping.parentElement?.tagName).toBe('H3');
    expect(shipping.parentElement?.className).toBe('st-AccordionHeader');
    expect(shipping.closest('.st-AccordionItem')).not.toBeNull();
    expect(shipping.getAttribute('aria-expanded')).toBe('false');
    expect([...shipping.children].map((child) => child.getAttribute('class'))).toEqual([
      'st-AccordionTriggerLabel',
      'st-Icon st-AccordionChevron',
    ]);
    expect(screen.queryByText('Two to five days.')).toBeNull();
  });

  it('opens one item at a time, its content in the inner box', async () => {
    const onValueChange = vi.fn();
    render(<Faq onValueChange={onValueChange} />);
    fireEvent.click(trigger('Shipping'));
    expect(onValueChange).toHaveBeenLastCalledWith(['shipping'], expect.anything());
    const content = screen.getByText('Two to five days.');
    expect(content.className).toBe('st-AccordionContentInner');
    expect(content.parentElement?.className).toBe('st-AccordionContent');
    expect(trigger('Shipping').getAttribute('aria-expanded')).toBe('true');
    expect(trigger('Shipping').hasAttribute('data-panel-open')).toBe(true);
    fireEvent.click(trigger('Returns'));
    expect(onValueChange).toHaveBeenLastCalledWith(['returns'], expect.anything());
    expect(trigger('Shipping').getAttribute('aria-expanded')).toBe('false');
    await waitFor(() => {
      expect(screen.queryByText('Two to five days.')).toBeNull();
    });
  });

  it('opens several with multiple, and follows defaultValue', () => {
    render(<Faq multiple defaultValue={['shipping']} />);
    fireEvent.click(trigger('Returns'));
    expect(trigger('Shipping').getAttribute('aria-expanded')).toBe('true');
    expect(trigger('Returns').getAttribute('aria-expanded')).toBe('true');
  });

  it('follows a controlled value', () => {
    const onValueChange = vi.fn();
    const { rerender } = render(<Faq value={[]} onValueChange={onValueChange} />);
    fireEvent.click(trigger('Returns'));
    expect(onValueChange).toHaveBeenLastCalledWith(['returns'], expect.anything());
    expect(trigger('Returns').getAttribute('aria-expanded')).toBe('false');
    rerender(<Faq value={['returns']} onValueChange={onValueChange} />);
    expect(trigger('Returns').getAttribute('aria-expanded')).toBe('true');
  });

  it('disables every item from the root', () => {
    const onValueChange = vi.fn();
    render(<Faq disabled onValueChange={onValueChange} />);
    expect(trigger('Shipping').hasAttribute('data-disabled')).toBe(true);
    fireEvent.click(trigger('Shipping'));
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('takes size, variant, radius, margins, className and style on the root', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <Faq
        ref={ref}
        size={{ initial: '1', md: '3' }}
        variant="surface"
        trim="both"
        radius="large"
        mt="2"
        className="mine"
        style={{ width: 300 }}
      />,
    );
    expect(ref.current).toBe(root());
    expect(root().className).toBe(
      'st-AccordionRoot st-variant-surface st-r-size-1 md:st-r-size-3 st-r-trim-both st-r-mt-2 mine',
    );
    expect(root().dataset.radius).toBe('large');
    expect(root().style.width).toBe('300px');
  });

  it('passes className, ref and render through to each part', () => {
    const triggerRef = React.createRef<HTMLButtonElement>();
    const contentRef = React.createRef<HTMLDivElement>();
    render(
      <Accordion.Root defaultValue={['a']}>
        <Accordion.Item value="a" className="item">
          <Accordion.Header render={<h2 />} className="header">
            <Accordion.Trigger ref={triggerRef} className="trigger">
              A
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content ref={contentRef} className="content">
            Inside
          </Accordion.Content>
        </Accordion.Item>
      </Accordion.Root>,
    );
    const a = trigger('A');
    expect(triggerRef.current).toBe(a);
    expect(a.className).toBe('st-AccordionTrigger trigger');
    expect(a.parentElement?.tagName).toBe('H2');
    expect(a.parentElement?.className).toBe('st-AccordionHeader header');
    expect(a.closest('.st-AccordionItem')?.className).toBe('st-AccordionItem item');
    expect(contentRef.current?.className).toBe('st-AccordionContent content');
  });

  it('keeps closed content in the DOM with hiddenUntilFound', () => {
    render(<Faq hiddenUntilFound />);
    const content = screen.getByText('Two to five days.').parentElement;
    expect(content?.getAttribute('hidden')).toBe('until-found');
  });
});

describe('Accordion styles', () => {
  let removeStyles: () => void;
  beforeAll(() => {
    removeStyles = addStyles();
  });
  afterAll(() => {
    removeStyles();
  });

  it.each([
    ['1', '14px', '8px 8px'],
    ['2', '14px', '12px 12px'],
    ['3', '16px', '12px 16px'],
  ] as const)('size %s sets the type and the padding', (size, fontSize, padding) => {
    render(
      <div className="stomme">
        <Faq size={size} defaultValue={['shipping']} />
      </div>,
    );
    expect(getComputedStyle(root()).fontSize).toBe(fontSize);
    const style = getComputedStyle(trigger('Shipping'));
    expect(`${style.paddingTop} ${style.paddingLeft}`).toBe(padding);
    expect(style.width).toBe('100%');
    const inner = getComputedStyle(screen.getByText('Two to five days.'));
    expect(`${inner.paddingBottom} ${inner.paddingLeft}`).toBe(padding);
  });

  it.each([
    ['ghost', ['1px', '1px'], '0px'],
    ['surface', ['1px', '0px'], '8px'],
  ] as const)('%s rules under the items, as Table does under rows', (variant, rules, radius) => {
    render(
      // The colour scales aren't in the test styles: give the rules one.
      <div className="stomme" style={{ '--gray-a5': 'red' } as React.CSSProperties}>
        <Faq variant={variant} />
      </div>,
    );
    expect([...root().children].map((item) => getComputedStyle(item).borderBottomWidth)).toEqual(
      rules,
    );
    expect(getComputedStyle(root()).borderTopLeftRadius).toBe(radius);
    expect(margins(root())).toBe('0px 0px 0px 0px');
  });

  it("centres the chevron on the label's first line", () => {
    render(
      <div className="stomme">
        <Faq size="3" />
      </div>,
    );
    const style = getComputedStyle(trigger('Shipping'));
    expect(style.alignItems).toBe('flex-start');
    const chevron = trigger('Shipping').lastElementChild;
    if (!chevron) throw new Error('No chevron');
    // A 24px line and a 15px chevron.
    expect(getComputedStyle(chevron).marginTop).toBe('4.5px');
  });

  /** Left and right padding of the first trigger and of its content. */
  function edgePadding(): string[] {
    const triggerStyle = getComputedStyle(trigger('Shipping'));
    const inner = getComputedStyle(screen.getByText('Two to five days.'));
    return [
      triggerStyle.paddingLeft,
      triggerStyle.paddingRight,
      inner.paddingLeft,
      inner.paddingRight,
    ];
  }

  it.each([
    ['normal', ['12px', '12px', '12px', '12px']],
    ['start', ['0px', '12px', '0px', '12px']],
    ['end', ['12px', '0px', '12px', '0px']],
    ['both', ['0px', '0px', '0px', '0px']],
  ] as const)('trim %s drops the padding on that edge', (trim, expected) => {
    render(
      <div className="stomme">
        <Faq trim={trim} defaultValue={['shipping']} />
      </div>,
    );
    expect(root().className).toContain(`st-r-trim-${trim}`);
    expect(edgePadding()).toEqual(expected);
    // The chevron's drawing is 3 units in from its frame: an end trim pulls it to the edge.
    const chevron = trigger('Shipping').lastElementChild;
    if (!chevron) throw new Error('No chevron');
    expect(getComputedStyle(chevron).marginRight).toBe(expected[1] === '0px' ? '-3px' : '0px');
  });

  it('trims responsively', () => {
    // jsdom's window is 1024px wide, so `md` applies and `lg` doesn't.
    render(
      <div className="stomme">
        <Faq trim={{ initial: 'both', md: 'normal', lg: 'start' }} defaultValue={['shipping']} />
      </div>,
    );
    expect(edgePadding()).toEqual(['12px', '12px', '12px', '12px']);
  });

  it('takes any edge padding from the custom properties', () => {
    const style = { '--accordion-padding-start': '2px' } as React.CSSProperties;
    render(
      <div className="stomme">
        <Faq style={style} defaultValue={['shipping']} />
      </div>,
    );
    expect(edgePadding()).toEqual(['2px', '12px', '2px', '12px']);
  });

  it('moves the focus ring outside a trimmed trigger, clear of its text', () => {
    render(
      <div className="stomme">
        <Faq />
        <Faq trim="start" />
      </div>,
    );
    const offsets = screen
      .getAllByRole('button', { name: 'Shipping' })
      .map((button) =>
        getComputedStyle(button).getPropertyValue('--accordion-focus-ring-offset').trim(),
      );
    // Untrimmed, the property is `initial` and the ring falls back to its -2px inset.
    expect(offsets).toEqual(['', '2px']);
  });

  it('turns the chevron while its item is open', () => {
    render(
      <div className="stomme">
        <Faq />
      </div>,
    );
    const chevron = trigger('Shipping').lastElementChild;
    if (!chevron) throw new Error('No chevron');
    expect(getComputedStyle(chevron).transform).toBe('none');
    fireEvent.click(trigger('Shipping'));
    expect(getComputedStyle(chevron).transform).toBe('rotate(180deg)');
  });
});
