import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

import { addStyles } from '../../test/styles';
import { SegmentedControl } from '.';

afterEach(cleanup);

function Mailbox(props: SegmentedControl.RootProps) {
  return (
    <SegmentedControl.Root aria-label="Mailbox" {...props}>
      <SegmentedControl.Item value="inbox">Inbox</SegmentedControl.Item>
      <SegmentedControl.Item value="drafts">Drafts</SegmentedControl.Item>
      <SegmentedControl.Item value="sent">Sent</SegmentedControl.Item>
    </SegmentedControl.Root>
  );
}

/** The only element matching `selector`. */
function one(selector: string, root: ParentNode = document): Element {
  const element = root.querySelector(selector);
  if (!element) throw new Error(`No ${selector}`);
  return element;
}

function checked(): string[] {
  return screen
    .getAllByRole('radio')
    .filter((radio) => radio.getAttribute('aria-checked') === 'true')
    .map((radio) => radio.textContent.slice(0, radio.textContent.length / 2));
}

describe('SegmentedControl', () => {
  it('renders a group of radios, named once, with the indicator last', () => {
    render(<Mailbox defaultValue="drafts" />);
    const root = screen.getByRole('group', { name: 'Mailbox' });
    expect(root.className).toBe('st-SegmentedControlRoot st-variant-surface st-r-size-2');
    const drafts = screen.getByRole('radio', { name: 'Drafts' });
    expect(drafts.tagName).toBe('BUTTON');
    expect(drafts.className).toBe('st-SegmentedControlItem');
    expect(drafts.getAttribute('aria-checked')).toBe('true');
    expect(drafts.hasAttribute('aria-pressed')).toBe(false);
    expect(drafts.hasAttribute('data-pressed')).toBe(true);
    expect(checked()).toEqual(['Drafts']);
    expect(
      [...drafts.querySelectorAll('span')].map((span) => [span.className, span.ariaHidden]),
    ).toEqual([
      ['st-SegmentedControlItemSeparator', null],
      ['st-SegmentedControlItemLabel', null],
      ['st-SegmentedControlItemLabelActive', null],
      ['st-SegmentedControlItemLabelInactive', 'true'],
    ]);
    expect(root.lastElementChild?.className).toBe('st-SegmentedControlIndicator');
    expect(root.children).toHaveLength(4);
  });

  it('selects the pressed item, and keeps it selected when pressed again', () => {
    const onValueChange = vi.fn();
    render(<Mailbox onValueChange={onValueChange} />);
    expect(checked()).toEqual([]);
    fireEvent.click(screen.getByRole('radio', { name: 'Sent' }));
    expect(onValueChange).toHaveBeenLastCalledWith('sent', expect.anything());
    expect(checked()).toEqual(['Sent']);
    fireEvent.click(screen.getByRole('radio', { name: 'Sent' }));
    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(checked()).toEqual(['Sent']);
    fireEvent.click(screen.getByRole('radio', { name: 'Inbox' }));
    expect(onValueChange).toHaveBeenLastCalledWith('inbox', expect.anything());
    expect(checked()).toEqual(['Inbox']);
  });

  it('follows a controlled value', () => {
    const onValueChange = vi.fn();
    const { rerender } = render(<Mailbox value="inbox" onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole('radio', { name: 'Sent' }));
    expect(onValueChange).toHaveBeenLastCalledWith('sent', expect.anything());
    expect(checked()).toEqual(['Inbox']);
    rerender(<Mailbox value="sent" onValueChange={onValueChange} />);
    expect(checked()).toEqual(['Sent']);
  });

  it('lets onValueChange cancel a change', () => {
    render(
      <Mailbox
        defaultValue="inbox"
        onValueChange={(_, eventDetails) => {
          eventDetails.cancel();
        }}
      />,
    );
    fireEvent.click(screen.getByRole('radio', { name: 'Sent' }));
    expect(checked()).toEqual(['Inbox']);
  });

  it('is one tab stop, with arrow keys between the items', async () => {
    render(<Mailbox defaultValue="inbox" />);
    const [inbox, drafts] = screen.getAllByRole('radio') as [HTMLElement, HTMLElement];
    expect(screen.getAllByRole('radio').map((radio) => radio.tabIndex)).toEqual([0, -1, -1]);
    inbox.focus();
    fireEvent.keyDown(inbox, { key: 'ArrowRight' });
    await waitFor(() => {
      expect(document.activeElement).toBe(drafts);
    });
    // Moving the focus doesn't select, as in Radix.
    expect(checked()).toEqual(['Inbox']);
  });

  it('takes keyboard focus from outside to the selected item', async () => {
    render(
      <>
        <button type="button">Before</button>
        <Mailbox defaultValue="sent" />
      </>,
    );
    screen.getByRole('button', { name: 'Before' }).focus();
    // The first item is Base UI's tab stop until the focus has moved.
    screen.getByRole('radio', { name: 'Inbox' }).focus();
    const sent = screen.getByRole('radio', { name: 'Sent' });
    expect(document.activeElement).toBe(sent);
    await waitFor(() => {
      expect(sent.tabIndex).toBe(0);
    });
  });

  it('takes size, variant, radius, margins, className and style on the root', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <Mailbox
        ref={ref}
        size={{ initial: '1', md: '3' }}
        variant="classic"
        radius="full"
        mt="2"
        className="mine"
        style={{ width: 300 }}
      />,
    );
    const root = screen.getByRole('group');
    expect(ref.current).toBe(root);
    expect(root.className).toBe(
      'st-SegmentedControlRoot st-variant-classic st-r-size-1 md:st-r-size-3 st-r-mt-2 mine',
    );
    expect(root.dataset.radius).toBe('full');
    expect(root.style.width).toBe('300px');
  });

  it('puts every other item prop on the button', () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(
      <SegmentedControl.Root aria-label="View">
        <SegmentedControl.Item value="list" ref={ref} className="mine" aria-label="List">
          <svg />
        </SegmentedControl.Item>
      </SegmentedControl.Root>,
    );
    const list = screen.getByRole('radio', { name: 'List' });
    expect(ref.current).toBe(list);
    expect(list.className).toBe('st-SegmentedControlItem mine');
  });

  it('disables every item from the root', () => {
    const onValueChange = vi.fn();
    render(<Mailbox disabled defaultValue="inbox" onValueChange={onValueChange} />);
    expect(screen.getByRole('group').hasAttribute('data-disabled')).toBe(true);
    for (const radio of screen.getAllByRole('radio')) {
      expect(radio.hasAttribute('data-disabled')).toBe(true);
      expect((radio as HTMLButtonElement).disabled).toBe(true);
    }
    fireEvent.click(screen.getByRole('radio', { name: 'Sent' }));
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('needs a root', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() =>
      render(<SegmentedControl.Item value="inbox">Inbox</SegmentedControl.Item>),
    ).toThrow('SegmentedControl.Item must be inside a SegmentedControl.Root.');
    vi.restoreAllMocks();
  });
});

describe('SegmentedControl styles', () => {
  let removeStyles: () => void;
  beforeAll(() => {
    removeStyles = addStyles();
  });
  afterAll(() => {
    removeStyles();
  });

  it.each([
    ['1', '24px', '12px', '12px', '4px'],
    ['2', '32px', '14px', '16px', '8px'],
    ['3', '40px', '16px', '16px', '12px'],
  ] as const)(
    'size %s sets the height, text, padding and gap',
    (size, height, fontSize, padding, gap) => {
      render(
        <div className="stomme">
          <Mailbox size={size} defaultValue="inbox" />
        </div>,
      );
      const root = screen.getByRole('group');
      expect(getComputedStyle(root).height).toBe(height);
      const label = one('.st-SegmentedControlItemLabel', root);
      const style = getComputedStyle(label);
      expect(style.fontSize).toBe(fontSize);
      expect(style.paddingInlineStart).toBe(padding);
      // The gap is between the icons and text inside each copy of the label.
      for (const copy of label.children) {
        const copyStyle = getComputedStyle(copy);
        expect(copyStyle.display).toBe('flex');
        expect(copyStyle.alignItems).toBe('center');
        expect(copyStyle.gap).toBe(gap);
      }
    },
  );

  it('sizes the indicator to one item and moves it under the selected one', () => {
    render(
      <div className="stomme">
        <Mailbox defaultValue="drafts" />
      </div>,
    );
    const indicator = one('.st-SegmentedControlIndicator');
    const style = () => getComputedStyle(indicator);
    expect(style().display).toBe('block');
    expect(style().getPropertyValue('--segmented-control-item-count')).toBe('3');
    expect(style().getPropertyValue('--segmented-control-indicator-index')).toBe('1');
    fireEvent.click(screen.getByRole('radio', { name: 'Sent' }));
    expect(style().getPropertyValue('--segmented-control-indicator-index')).toBe('2');
  });

  it('hides the indicator while nothing is selected', () => {
    render(
      <div className="stomme">
        <Mailbox />
      </div>,
    );
    const indicator = one('.st-SegmentedControlIndicator');
    expect(getComputedStyle(indicator).display).toBe('none');
  });
});
