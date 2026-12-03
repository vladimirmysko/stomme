import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as React from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { Tooltip, type TooltipProps } from '.';
import { IconButton } from '../icon-button';
import { Theme } from '../theme';

afterEach(cleanup);

function Example(props: Partial<TooltipProps>) {
  return (
    <Tooltip content="Add to library" {...props}>
      <IconButton aria-label="Add">+</IconButton>
    </Tooltip>
  );
}

function popup(): HTMLElement | null {
  return document.querySelector<HTMLElement>('.st-TooltipPopup');
}

async function wait(ms: number) {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, ms));
  });
}

describe('Tooltip', () => {
  it('renders its child as the trigger, and no tooltip until it opens', () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(
      <Tooltip content="Add to library">
        <IconButton ref={ref} aria-label="Add">
          +
        </IconButton>
      </Tooltip>,
    );
    const trigger = screen.getByRole('button', { name: 'Add' });
    expect(trigger.className).toContain('st-IconButton');
    expect(ref.current).toBe(trigger);
    expect(popup()).toBeNull();
  });

  it('opens on hover after the root Theme’s 200ms delay, as in Radix Themes', async () => {
    render(
      <Theme>
        <Example />
      </Theme>,
    );
    const trigger = screen.getByRole('button', { name: 'Add' });
    fireEvent.mouseEnter(trigger);
    fireEvent.mouseMove(trigger);
    await wait(100);
    expect(popup()).toBeNull();
    // Well before Base UI's own 600ms.
    await wait(200);
    expect(popup()).not.toBeNull();
  });

  it('takes its own delay', async () => {
    render(
      <Theme>
        <Example delay={0} />
      </Theme>,
    );
    fireEvent.mouseEnter(screen.getByRole('button', { name: 'Add' }));
    await wait(20);
    expect(popup()).not.toBeNull();
  });

  it('opens when the trigger is focused, and closes on Escape', async () => {
    render(<Example />);
    const trigger = screen.getByRole('button', { name: 'Add' });
    act(() => {
      trigger.focus();
    });
    await waitFor(() => {
      expect(popup()).not.toBeNull();
    });
    fireEvent.keyDown(trigger, { key: 'Escape' });
    await waitFor(() => {
      expect(popup()).toBeNull();
    });
  });

  it('says its content in size 1 text, with an arrow', () => {
    render(<Example defaultOpen />);
    const text = screen.getByText('Add to library');
    expect(text.tagName).toBe('P');
    expect(text.className).toBe('st-Text st-r-size-1 st-TooltipText');
    expect(text.parentElement).toBe(popup());
    expect(popup()?.querySelector('.st-TooltipArrow svg')).not.toBeNull();
  });

  it('takes the width props and other props on the popup', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Example defaultOpen maxWidth="200px" className="mine" id="tip" ref={ref} />);
    const content = popup();
    expect(content?.className).toBe('st-TooltipPopup st-r-max-w mine');
    expect(content?.style.getPropertyValue('--st-max-w')).toBe('200px');
    expect(content?.id).toBe('tip');
    expect(ref.current).toBe(content);
  });

  it('places the tooltip above the trigger, centred, as Radix Themes does', () => {
    render(<Example defaultOpen />);
    const content = popup();
    expect(content?.getAttribute('data-side')).toBe('top');
    expect(content?.getAttribute('data-align')).toBe('center');
    expect(content?.parentElement?.className).toBe('st-TooltipPositioner');
    expect(document.querySelector('.st-TooltipArrow')?.getAttribute('data-side')).toBe('top');
  });

  it('passes side and align to the positioner', () => {
    render(<Example defaultOpen side="right" align="start" />);
    const content = popup();
    expect(content?.getAttribute('data-side')).toBe('right');
    expect(content?.getAttribute('data-align')).toBe('start');
  });

  it('does not open while disabled', async () => {
    render(<Example disabled delay={0} />);
    fireEvent.mouseEnter(screen.getByRole('button', { name: 'Add' }));
    await wait(20);
    expect(popup()).toBeNull();
  });

  it('is controlled through open and onOpenChange', async () => {
    const changes: boolean[] = [];
    const { rerender } = render(
      <Example open={false} onOpenChange={(open) => changes.push(open)} />,
    );
    act(() => {
      screen.getByRole('button', { name: 'Add' }).focus();
    });
    await waitFor(() => {
      expect(changes).toEqual([true]);
    });
    expect(popup()).toBeNull();
    rerender(<Example open />);
    expect(popup()).not.toBeNull();
  });

  it('carries the Theme it was rendered in into the portal', () => {
    render(
      <Theme accentColor="crimson">
        <Theme appearance="dark">
          <Example defaultOpen />
        </Theme>
      </Theme>,
    );
    const theme = popup()?.closest('.stomme');
    expect(theme?.className).toBe('stomme dark st-PortalTheme st-TooltipTheme');
    expect(theme?.getAttribute('data-accent-color')).toBe('crimson');
  });
});
