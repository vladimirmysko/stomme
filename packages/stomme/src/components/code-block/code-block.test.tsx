import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

import { addStyles, margins } from '../../test/styles';
import { CodeBlock } from '.';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('CodeBlock', () => {
  it('renders a size 2 surface figure with a captioned header and a focusable pre', () => {
    render(
      <CodeBlock.Root data-testid="root">
        <CodeBlock.Header data-testid="header">
          <CodeBlock.Title>app.tsx</CodeBlock.Title>
        </CodeBlock.Header>
        <CodeBlock.Content data-testid="content">{'a'}</CodeBlock.Content>
      </CodeBlock.Root>,
    );
    const root = screen.getByTestId('root');
    expect(root.tagName).toBe('FIGURE');
    expect(root.className).toBe('st-CodeBlockRoot st-variant-surface st-r-size-2');
    expect(screen.getByTestId('header').className).toBe('st-CodeBlockHeader');
    expect(screen.getByText('app.tsx').tagName).toBe('FIGCAPTION');
    expect(screen.getByText('app.tsx').className).toBe('st-CodeBlockTitle');
    const content = screen.getByTestId('content');
    expect(content.tagName).toBe('PRE');
    expect(content.className).toBe('st-CodeBlockContent');
    expect(content.tabIndex).toBe(0);
  });

  it('maps size, variant and margins', () => {
    render(
      <CodeBlock.Root
        data-testid="root"
        size={{ initial: '1', md: '3' }}
        variant="soft"
        mb="4"
        className="mine"
      />,
    );
    expect(screen.getByTestId('root').className).toBe(
      'st-CodeBlockRoot st-variant-soft st-r-size-1 md:st-r-size-3 st-r-mb-4 mine',
    );
  });

  it('splits a string into lines, joined by newlines, without a trailing empty line', () => {
    render(<CodeBlock.Content data-testid="content">{'one\r\n\nthree\n'}</CodeBlock.Content>);
    const content = screen.getByTestId('content');
    const lines = content.querySelectorAll('code > [data-line]');
    expect([...lines].map((line) => line.textContent)).toEqual(['one', '', 'three']);
    expect(content.textContent).toBe('one\n\nthree');
  });

  it('highlights lines, numbers them and wraps', () => {
    render(
      <CodeBlock.Content data-testid="content" highlightLines={[2]} lineNumbers wrap>
        {Array.from({ length: 12 }, (_, i) => `line ${i + 1}`).join('\n')}
      </CodeBlock.Content>,
    );
    const content = screen.getByTestId('content');
    expect(content.className).toBe('st-CodeBlockContent st-line-numbers st-wrap');
    expect(content.style.getPropertyValue('--code-block-line-number-digits')).toBe('2');
    const highlighted = content.querySelectorAll('[data-highlighted-line]');
    expect([...highlighted].map((line) => line.textContent)).toEqual(['line 2']);
  });

  it('keeps highlighted children as they are', () => {
    render(
      <CodeBlock.Content data-testid="content" className="shiki">
        <code>
          <span className="line">
            <span style={{ color: 'red' }}>const</span>
          </span>
        </code>
      </CodeBlock.Content>,
    );
    const content = screen.getByTestId('content');
    expect(content.className).toBe('st-CodeBlockContent shiki');
    expect(content.querySelector('code > .line')?.textContent).toBe('const');
  });

  describe('CopyButton', () => {
    function setup(props: React.ComponentProps<typeof CodeBlock.CopyButton> = {}) {
      const writeText = vi.fn(() => Promise.resolve());
      vi.stubGlobal('navigator', { clipboard: { writeText } });
      render(
        <CodeBlock.Root>
          <CodeBlock.Header>
            <CodeBlock.Title>file</CodeBlock.Title>
            <CodeBlock.CopyButton {...props} />
          </CodeBlock.Header>
          <CodeBlock.Content lineNumbers>{'a\nb'}</CodeBlock.Content>
        </CodeBlock.Root>,
      );
      return { writeText, button: screen.getByRole('button', { name: 'Copy code' }) };
    }

    it('renders a gray ghost icon button', () => {
      const { button } = setup();
      expect(button.className).toBe(
        'st-BaseButton st-IconButton st-variant-ghost st-r-size-1 st-CodeBlockCopyButton',
      );
      expect(button.dataset.accentColor).toBe('gray');
    });

    it('copies the code without its line numbers, then confirms for a while', async () => {
      vi.useFakeTimers();
      const onCopy = vi.fn();
      const { writeText, button } = setup({ onCopy, copiedDuration: 1000 });
      await act(async () => {
        fireEvent.click(button);
        await Promise.resolve();
      });
      expect(writeText).toHaveBeenCalledWith('a\nb');
      expect(onCopy).toHaveBeenCalledWith('a\nb');
      expect(button.hasAttribute('data-copied')).toBe(true);
      expect(screen.getByRole('status').textContent).toBe('Copied');
      act(() => {
        vi.advanceTimersByTime(1000);
      });
      expect(button.hasAttribute('data-copied')).toBe(false);
      expect(screen.getByRole('status').textContent).toBe('');
    });

    it('copies the code it is given, and not when the click is prevented', async () => {
      const { writeText, button } = setup({ code: 'npm i' });
      await act(async () => {
        fireEvent.click(button);
        await Promise.resolve();
      });
      expect(writeText).toHaveBeenCalledWith('npm i');
      cleanup();

      const prevented = setup({
        onClick: (event) => {
          event.preventDefault();
        },
      });
      fireEvent.click(prevented.button);
      expect(prevented.writeText).not.toHaveBeenCalled();
    });
  });
});

describe('CodeBlock tabs', () => {
  afterEach(() => {
    localStorage.clear();
  });

  function PackageManagers({ syncKey, testId }: { syncKey?: string; testId?: string }) {
    return (
      <CodeBlock.Root data-testid={testId}>
        <CodeBlock.Tabs defaultValue="npm" syncKey={syncKey}>
          <CodeBlock.Header>
            <CodeBlock.TabList>
              <CodeBlock.Tab value="npm">npm</CodeBlock.Tab>
              <CodeBlock.Tab value="bun">bun</CodeBlock.Tab>
            </CodeBlock.TabList>
            <CodeBlock.CopyButton />
          </CodeBlock.Header>
          <CodeBlock.TabPanel value="npm">
            <CodeBlock.Content>npm install stomme</CodeBlock.Content>
          </CodeBlock.TabPanel>
          <CodeBlock.TabPanel value="bun" keepMounted>
            <CodeBlock.Content>bun add stomme</CodeBlock.Content>
          </CodeBlock.TabPanel>
        </CodeBlock.Tabs>
      </CodeBlock.Root>
    );
  }

  it('renders the default tab and switches on click', () => {
    render(<PackageManagers />);
    const npm = screen.getByRole('tab', { name: 'npm' });
    expect(npm.className).toBe('st-CodeBlockTab');
    expect(npm.getAttribute('aria-selected')).toBe('true');
    expect(screen.getByRole('tablist').className).toBe('st-CodeBlockTabList');
    const panel = screen.getByRole('tabpanel');
    expect(panel.className).toBe('st-CodeBlockTabPanel');
    // The content inside is focusable, so the panel isn't.
    expect(panel.tabIndex).toBe(-1);
    expect(panel.textContent).toBe('npm install stomme');

    fireEvent.click(screen.getByRole('tab', { name: 'bun' }));
    expect(screen.getByRole('tabpanel').textContent).toBe('bun add stomme');
  });

  it('copies the active tab, skipping a hidden panel kept mounted', async () => {
    const writeText = vi.fn(() => Promise.resolve());
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    render(<PackageManagers />);
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copy code' }));
      await Promise.resolve();
    });
    expect(writeText).toHaveBeenLastCalledWith('npm install stomme');

    fireEvent.click(screen.getByRole('tab', { name: 'bun' }));
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copy code' }));
      await Promise.resolve();
    });
    expect(writeText).toHaveBeenLastCalledWith('bun add stomme');
  });

  it('switches blocks with the same sync key together and remembers the choice', () => {
    render(
      <>
        <PackageManagers syncKey="pm" testId="first" />
        <PackageManagers syncKey="pm" testId="second" />
        <PackageManagers testId="unsynced" />
      </>,
    );
    const tab = (block: string, name: string) =>
      within(screen.getByTestId(block)).getByRole('tab', { name });
    act(() => {
      fireEvent.click(tab('first', 'bun'));
    });
    expect(tab('first', 'bun').getAttribute('aria-selected')).toBe('true');
    expect(tab('second', 'bun').getAttribute('aria-selected')).toBe('true');
    expect(tab('unsynced', 'npm').getAttribute('aria-selected')).toBe('true');
    expect(localStorage.getItem('stomme-code-block:pm')).toBe('bun');

    cleanup();
    render(<PackageManagers syncKey="pm" testId="later" />);
    expect(tab('later', 'bun').getAttribute('aria-selected')).toBe('true');
  });

  it('falls back to the first tab when the remembered one is missing', () => {
    localStorage.setItem('stomme-code-block:pm', 'yarn');
    render(<PackageManagers syncKey="pm" />);
    expect(screen.getByRole('tab', { name: 'npm' }).getAttribute('aria-selected')).toBe('true');
  });
});

describe('CodeBlock styles', () => {
  let removeStyles: () => void;
  beforeAll(() => {
    removeStyles = addStyles();
  });
  afterAll(() => {
    removeStyles();
  });

  it.each([
    ['1', '12px', '32px'],
    ['2', '16px', '40px'],
    ['3', '24px', '48px'],
  ] as const)('size %s sets the padding and the header height', (size, padding, height) => {
    render(
      <div className="stomme">
        <CodeBlock.Root size={size}>
          <CodeBlock.Header data-testid="header" />
          <CodeBlock.Content data-testid="content">{'x'}</CodeBlock.Content>
        </CodeBlock.Root>
      </div>,
    );
    expect(getComputedStyle(screen.getByTestId('content')).paddingTop).toBe(padding);
    const header = getComputedStyle(screen.getByTestId('header'));
    expect(header.minHeight).toBe(height);
    expect(header.paddingLeft).toBe(padding);
  });

  it('floats a copy button placed in the root', () => {
    vi.stubGlobal('navigator', { clipboard: { writeText: vi.fn() } });
    render(
      <div className="stomme">
        <CodeBlock.Root>
          <CodeBlock.CopyButton />
          <CodeBlock.Content>{'x'}</CodeBlock.Content>
        </CodeBlock.Root>
      </div>,
    );
    expect(getComputedStyle(screen.getByRole('button')).position).toBe('absolute');
  });

  it('keeps the margins of the root', () => {
    render(
      <div className="stomme">
        <CodeBlock.Root data-testid="root" mt="2" />
      </div>,
    );
    expect(margins(screen.getByTestId('root'))).toBe('8px 0px 0px 0px');
  });
});
