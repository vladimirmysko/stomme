import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

import { ArrowRightIcon, BookmarkIcon, ChevronRightIcon, PlusIcon } from '../../icons';
import { addStyles, margins } from '../../test/styles';
import { Box } from '../box';
import { Button } from './button';

afterEach(cleanup);

describe('Button', () => {
  it('renders a solid size 2 button of type button', () => {
    render(<Button>Save</Button>);
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button.tagName).toBe('BUTTON');
    expect(button.getAttribute('type')).toBe('button');
    expect(button.className).toBe('st-BaseButton st-Button st-variant-solid st-r-size-2');
    expect(button.hasAttribute('data-accent-color')).toBe(false);
    expect(button.hasAttribute('data-radius')).toBe(false);
  });

  it('maps size, variant, colour, contrast, radius and margins', () => {
    render(
      <Button
        size={{ initial: '1', md: '3' }}
        variant="soft"
        color="crimson"
        highContrast
        radius="full"
        mt="2"
        ml="10px"
        className="mine"
        style={{ color: 'red' }}
      >
        Save
      </Button>,
    );
    const button = screen.getByRole('button');
    expect(button.className).toBe(
      'st-BaseButton st-Button st-variant-soft st-high-contrast st-r-size-1 md:st-r-size-3 st-r-mt-2 st-r-ml mine',
    );
    expect(button.dataset.accentColor).toBe('crimson');
    expect(button.dataset.radius).toBe('full');
    expect(button.style.getPropertyValue('--st-ml')).toBe('10px');
    expect(button.style.color).toBe('red');
  });

  it('calls className and style functions with the state', () => {
    const className = vi.fn((state: { disabled: boolean }) => (state.disabled ? 'off' : 'on'));
    render(
      <Button disabled mt="10px" className={className} style={() => ({ color: 'red' })}>
        Save
      </Button>,
    );
    const button = screen.getByRole('button');
    expect(className).toHaveBeenCalledWith(expect.objectContaining({ disabled: true }));
    expect(button.className).toBe(
      'st-BaseButton st-Button st-variant-solid st-r-size-2 st-r-mt off',
    );
    expect(button.style.getPropertyValue('--st-mt')).toBe('10px');
    expect(button.style.color).toBe('red');
  });

  it('is disabled through ui-sdk, with the data attribute the styles use', () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Save
      </Button>,
    );
    const button = screen.getByRole('button');
    expect(button.hasAttribute('disabled')).toBe(true);
    expect(button.hasAttribute('data-disabled')).toBe(true);
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('shows a spinner while loading, keeping its name and focus', () => {
    const onClick = vi.fn();
    render(
      <Button loading size="4" onClick={onClick}>
        <BookmarkIcon /> Save
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button.className).toContain('st-loading');
    // Focusable while disabled: aria-disabled instead of the disabled attribute.
    expect(button.hasAttribute('disabled')).toBe(false);
    expect(button.getAttribute('aria-disabled')).toBe('true');
    expect(button.hasAttribute('data-disabled')).toBe(true);
    expect(button.querySelector('.st-BaseButtonContent')?.getAttribute('aria-hidden')).toBe('true');
    expect(button.querySelector('.st-VisuallyHidden')?.textContent).toBe(' Save');
    expect(button.querySelector('.st-Spinner')?.className).toBe('st-Spinner st-r-size-3');
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('sizes the spinner at every breakpoint of the button', () => {
    render(
      <Button loading size={{ initial: '1', md: '4' }}>
        Save
      </Button>,
    );
    expect(document.querySelector('.st-Spinner')?.className).toBe(
      'st-Spinner st-r-size-1 md:st-r-size-3',
    );
  });

  it('lets an explicit disabled or focusableWhenDisabled win over loading', () => {
    render(
      <Button loading focusableWhenDisabled={false}>
        Save
      </Button>,
    );
    expect(screen.getByRole('button').hasAttribute('disabled')).toBe(true);
  });

  it('forwards its ref and renders another element through render', () => {
    const ref = React.createRef<HTMLElement>();
    render(
      <Button ref={ref} render={<div />}>
        Div
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Div' });
    expect(button.tagName).toBe('DIV');
    expect(ref.current).toBe(button);
    expect(button.getAttribute('tabindex')).toBe('0');
  });

  it('renders a link through render, which disabled keeps from navigating', () => {
    render(
      <Button disabled render={<a href="/docs" />}>
        Docs
      </Button>,
    );
    const link = screen.getByText('Docs');
    expect(link.tagName).toBe('A');
    expect(link.hasAttribute('data-disabled')).toBe(true);
    expect(link.getAttribute('aria-disabled')).toBe('true');
  });

  it('submits a form with type="submit"', () => {
    const onSubmit = vi.fn((event: React.SyntheticEvent) => {
      event.preventDefault();
    });
    render(
      <form onSubmit={onSubmit}>
        <Button type="submit">Send</Button>
      </form>,
    );
    fireEvent.click(screen.getByRole('button'));
    expect(onSubmit).toHaveBeenCalledOnce();
  });
});

// jsdom's window is 1024px wide, so `md` applies and `lg` doesn't.
describe('Button margins', () => {
  let removeStyles: () => void;
  beforeAll(() => {
    removeStyles = addStyles();
  });
  afterAll(() => {
    removeStyles();
  });

  // Size 2: the ghost padding is space-1 (4px) by space-2 (8px).
  const button = (element: React.ReactElement) => {
    render(<div className="stomme">{element}</div>);
    return screen.getByRole('button');
  };

  it('pulls a ghost button back by its padding', () => {
    expect(margins(button(<Button variant="ghost">Save</Button>))).toBe('-4px -8px -4px -8px');
  });

  it('adds a margin prop on a ghost button to the offset', () => {
    expect(
      margins(
        button(
          <Button variant="ghost" mt="2">
            Save
          </Button>,
        ),
      ),
    ).toBe('4px -8px -4px -8px');
  });

  it('lets a longhand win over a shorthand, each added to the offset', () => {
    expect(
      margins(
        button(
          <Button variant="ghost" m="3" mx="1" ml="-2">
            Save
          </Button>,
        ),
      ),
    ).toBe('8px -4px 8px -16px');
  });

  it('adds arbitrary and responsive values too', () => {
    expect(
      margins(
        button(
          <Button variant="ghost" size="4" mt="10px" mb={{ initial: '1', md: '5' }}>
            Save
          </Button>,
        ),
      ),
      // Size 4: space-2 (8px) by space-4 (16px).
    ).toBe('2px -16px 16px -16px');
  });

  it('replaces the offset with auto, which nothing can be added to', () => {
    expect(
      margins(
        button(
          <Button variant="ghost" ml={{ initial: '2', md: 'auto' }} mr="auto">
            Save
          </Button>,
        ),
      ),
    ).toBe('-4px auto -4px auto');
  });

  it('keeps the offset when an ancestor has a margin', () => {
    render(
      <Box className="stomme" mt="5" mx="2">
        <Button variant="ghost">Save</Button>
      </Box>,
    );
    expect(margins(screen.getByRole('button'))).toBe('-4px -8px -4px -8px');
  });

  it("doesn't change margins inside a ghost button", () => {
    render(
      <div className="stomme">
        <Button variant="ghost" mt="1">
          <Box mt="2" data-testid="direct">
            <Box ml="3" data-testid="nested" />
          </Box>
        </Button>
      </div>,
    );
    expect(margins(screen.getByTestId('direct'))).toBe('8px 0px 0px 0px');
    expect(margins(screen.getByTestId('nested'))).toBe('0px 0px 0px 12px');
  });

  it('sets the margin of the other variants as given', () => {
    expect(margins(button(<Button>Save</Button>))).toBe('0px 0px 0px 0px');
    cleanup();
    expect(
      margins(
        button(
          <Button variant="soft" my="2" mb="-1">
            Save
          </Button>,
        ),
      ),
    ).toBe('8px 0px -4px 0px');
  });
});

// Size 2 icons are 16px, so a grid unit is 16 / 15 px.
describe('Button optical alignment', () => {
  let removeStyles: () => void;
  beforeAll(() => {
    removeStyles = addStyles();
  });
  afterAll(() => {
    removeStyles();
  });

  const icons = (element: React.ReactElement) => {
    render(<div className="stomme">{element}</div>);
    const button = screen.getByRole('button');
    return { button, svgs: [...button.querySelectorAll('svg')].map(margins) };
  };

  it('pulls a leading icon into the padding by the empty space on its left', () => {
    const { button, svgs } = icons(
      <Button>
        <BookmarkIcon /> Save
      </Button>,
    );
    expect(button.className).toContain('st-starts-with-element');
    // Bookmark leaves 3 of 15 units empty: 3.2px.
    expect(svgs).toEqual(['0px 0px 0px -3.2px']);
  });

  it('pulls a trailing icon in on its right', () => {
    const { svgs } = icons(
      <Button size="4">
        Next <ChevronRightIcon />
      </Button>,
    );
    // Size 4 icons are 20px; chevron-right leaves 4.25 units on the right.
    expect(svgs).toEqual(['0px -5.66667px 0px 0px']);
  });

  it('aligns icons at both ends, each by its own side', () => {
    const { svgs } = icons(
      <Button variant="ghost">
        <PlusIcon /> Add <ArrowRightIcon />
      </Button>,
    );
    expect(svgs).toEqual(['0px 0px 0px -2.4px', '0px -2.13333px 0px 0px']);
  });

  it('keeps the alignment while loading, so the size holds', () => {
    const { svgs } = icons(
      <Button loading>
        <BookmarkIcon /> Save
      </Button>,
    );
    expect(svgs[0]).toBe('0px 0px 0px -3.2px');
  });

  it('measures from the right in right-to-left text', () => {
    const { svgs } = icons(
      <Button dir="rtl">
        <ChevronRightIcon /> Next
      </Button>,
    );
    // The start is the right: chevron-right leaves 4.25 units there.
    expect(svgs).toEqual(['0px -4.53333px 0px 0px']);
  });

  it('follows the nearest dir, the end reading the left inset in right-to-left text', () => {
    render(
      <div className="stomme" dir="rtl">
        <Button>
          Next <ChevronRightIcon />
        </Button>
        <div dir="ltr">
          <Button>
            Next <ChevronRightIcon />
          </Button>
        </div>
      </div>,
    );
    const svgs = screen.getAllByRole('button').map((button) => {
      const svg = button.querySelector('svg');
      if (!svg) throw new Error('expected an icon');
      return margins(svg);
    });
    // Chevron-right leaves 6 units on the left, 4.25 on the right.
    expect(svgs).toEqual(['0px 0px 0px -6.4px', '0px -4.53333px 0px 0px']);
  });

  it('leaves an icon alone without other content, or with its own size', () => {
    expect(
      icons(
        <Button>
          <PlusIcon />
        </Button>,
      ).svgs,
    ).toEqual(['0px 0px 0px 0px']);
    cleanup();
    expect(
      icons(
        <Button>
          <PlusIcon width="15" /> Add
        </Button>,
      ).svgs,
    ).toEqual(['0px 0px 0px 0px']);
  });
});
