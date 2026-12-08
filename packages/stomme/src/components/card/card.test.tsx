import { Popover } from '@base-ui/react/popover';
import { cleanup, render, screen } from '@testing-library/react';
import * as React from 'react';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

import { addStyles, margins } from '../../test/styles';
import { Inset } from '../inset/inset';
import { Card } from '.';

afterEach(cleanup);

describe('Card', () => {
  it('renders a size 1 surface div by default', () => {
    render(<Card data-testid="card">Content</Card>);
    const card = screen.getByTestId('card');
    expect(card.tagName).toBe('DIV');
    expect(card.className).toBe('st-BaseCard st-Card st-variant-surface st-r-size-1');
    expect(card.textContent).toBe('Content');
  });

  it('maps size, variant and margins, and keeps className and style', () => {
    render(
      <Card
        data-testid="card"
        size={{ initial: '2', md: '5' }}
        variant="classic"
        mb="4"
        className="mine"
        style={{ opacity: 0.5 }}
      />,
    );
    const card = screen.getByTestId('card');
    expect(card.className).toBe(
      'st-BaseCard st-Card st-variant-classic st-r-size-2 md:st-r-size-5 st-r-mb-4 mine',
    );
    expect(card.style.opacity).toBe('0.5');
  });

  it('renders another element and forwards the ref', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Card ref={ref} render={<a href="/profile" />} variant="ghost" />);
    const link = screen.getByRole('link');
    expect(ref.current).toBe(link);
    expect(link.getAttribute('href')).toBe('/profile');
    expect(link.className).toBe('st-BaseCard st-Card st-variant-ghost st-r-size-1');
  });

  it('works as a Base UI trigger, marked while its popup is open', () => {
    render(
      <Popover.Root defaultOpen>
        <Popover.Trigger render={<Card render={<button type="button" />} />}>Open</Popover.Trigger>
      </Popover.Root>,
    );
    const trigger = screen.getByRole('button', { name: 'Open' });
    expect(trigger.className).toBe('st-BaseCard st-Card st-variant-surface st-r-size-1');
    expect(trigger.hasAttribute('data-popup-open')).toBe(true);
  });
});

describe('Card styles', () => {
  let removeStyles: () => void;
  beforeAll(() => {
    removeStyles = addStyles();
  });
  afterAll(() => {
    removeStyles();
  });

  function renderCard(props: React.ComponentProps<typeof Card> = {}) {
    render(
      <div className="stomme">
        <Card data-testid="card" {...props} />
      </div>,
    );
    return screen.getByTestId('card');
  }

  it.each([
    ['1', '12px', '8px'],
    ['2', '16px', '8px'],
    ['3', '24px', '12px'],
    ['4', '32px', '12px'],
    ['5', '48px', '16px'],
  ] as const)('size %s sets the padding and corner radius', (size, padding, radius) => {
    const style = getComputedStyle(renderCard({ size }));
    expect([style.paddingTop, style.paddingRight, style.paddingBottom, style.paddingLeft]).toEqual([
      padding,
      padding,
      padding,
      padding,
    ]);
    expect(style.borderTopLeftRadius).toBe(radius);
  });

  it('pulls a ghost card out by its padding, plus its margin props', () => {
    expect(margins(renderCard({ variant: 'ghost', size: '2' }))).toBe('-16px -16px -16px -16px');
    cleanup();
    expect(margins(renderCard({ variant: 'ghost', size: '2', mt: '2', ml: 'auto' }))).toBe(
      '-8px -16px -16px auto',
    );
    cleanup();
    expect(margins(renderCard({ size: '2' }))).toBe('0px 0px 0px 0px');
  });

  it("doesn't pass a ghost card's offset to margins inside it", () => {
    render(
      <div className="stomme">
        <Card variant="ghost" size="2">
          <Card data-testid="inner" mt="2" />
        </Card>
      </div>,
    );
    expect(margins(screen.getByTestId('inner'))).toBe('8px 0px 0px 0px');
  });

  it('lets an Inset bleed into its padding, inside the border', () => {
    render(
      <div className="stomme">
        <Card size="2">
          <Inset data-testid="inset" side="top" />
        </Card>
      </div>,
    );
    expect(margins(screen.getByTestId('inset'))).toBe('-15px -15px 0px -15px');
  });

  it('gives a soft card no border, so an Inset bleeds into all its padding, and no offset', () => {
    render(
      <div className="stomme">
        <Card data-testid="card" variant="soft" size="2">
          <Inset data-testid="inset" side="top" />
        </Card>
      </div>,
    );
    expect(margins(screen.getByTestId('inset'))).toBe('-16px -16px 0px -16px');
    expect(margins(screen.getByTestId('card'))).toBe('0px 0px 0px 0px');
  });

  it('takes no browser styles as a button', () => {
    const style = getComputedStyle(renderCard({ render: <button type="button" /> }));
    expect(style.display).toBe('block');
    expect(style.paddingTop).toBe('12px');
    expect(style.borderTopStyle).toBe('none');
  });
});
