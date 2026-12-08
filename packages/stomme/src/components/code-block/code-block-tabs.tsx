'use client';

import { Tabs as BaseUITabs } from '@base-ui/react/tabs';
import * as React from 'react';

import { mergeClassName } from '../../helpers/state-props';

/*
 * Tabs that switch between versions of the same code, such as one command for
 * each package manager, on Base UI's Tabs. Blocks with the same `syncKey`
 * switch together and remember the choice, as Docusaurus' `groupId` and
 * Starlight's `syncKey` do.
 */

// The choices of synced tabs, in local storage so they outlast the page, and
// in memory for when storage is unavailable.

const storagePrefix = 'stomme-code-block:';
const memory = new Map<string, string>();
const listeners = new Set<() => void>();

function readChoice(key: string): string | null {
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(storagePrefix + key);
  } catch {
    // Storage can be blocked, as in some private windows.
  }
  return stored ?? memory.get(key) ?? null;
}

function writeChoice(key: string, value: string): void {
  memory.set(key, value);
  try {
    localStorage.setItem(storagePrefix + key, value);
  } catch {
    // Blocked or full: the choice is kept for this page only.
  }
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  // Another window changed the choice.
  window.addEventListener('storage', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

// Tabs

type TabsRootProps = BaseUITabs.Root.Props;

type CodeBlockTabsOwnProps = {
  /** The tab shown first, and the one the server renders. */
  defaultValue?: unknown;
  /**
   * Blocks with the same key show the same tab: choosing one in a block
   * chooses it in the others, and the choice is remembered in local storage.
   * Give the tabs string values.
   */
  syncKey?: string | undefined;
};

export interface CodeBlockTabsProps
  extends Omit<TabsRootProps, keyof CodeBlockTabsOwnProps>, CodeBlockTabsOwnProps {}

/**
 * Switches between versions of the code: Base UI's Tabs root, which lays out
 * nothing of its own. Put it in CodeBlock.Root around the header and the
 * panels, and give it a `defaultValue`, so the server renders that panel.
 */
export function CodeBlockTabs(props: CodeBlockTabsProps): React.ReactElement {
  const { syncKey, defaultValue, onValueChange, className, ...rest } = props;
  const synced = React.useSyncExternalStore(
    subscribe,
    () => (syncKey === undefined ? null : readChoice(syncKey)),
    // The server, and hydration, render the default.
    () => null,
  );
  // Base UI's root is uncontrolled: a choice made elsewhere remounts it with
  // that choice as its default, which is fixed for each mount. A choice that
  // isn't one of its tabs falls back to the first tab.
  const [mount, setMount] = React.useState(() => ({ key: 0, value: synced ?? defaultValue }));
  const current = React.useRef(mount.value);
  React.useEffect(() => {
    if (synced !== null && synced !== current.current) {
      current.current = synced;
      setMount((previous) => ({ key: previous.key + 1, value: synced }));
    }
  }, [synced]);

  return (
    <BaseUITabs.Root
      {...rest}
      key={mount.key}
      defaultValue={mount.value}
      className={mergeClassName('st-CodeBlockTabs', className)}
      onValueChange={(value, details) => {
        current.current = value;
        // Only the user's own choices are shared, not Base UI's fallbacks.
        if (syncKey !== undefined && details.reason === 'none') {
          writeChoice(syncKey, String(value));
        }
        onValueChange?.(value, details);
      }}
    />
  );
}

// Tab list

export type CodeBlockTabListProps = BaseUITabs.List.Props;

/** The tabs: Base UI's Tabs list, a `div` for CodeBlock.Header. */
export function CodeBlockTabList(props: CodeBlockTabListProps): React.ReactElement {
  const { className, ...rest } = props;
  return <BaseUITabs.List {...rest} className={mergeClassName('st-CodeBlockTabList', className)} />;
}

// Tab

export type CodeBlockTabProps = BaseUITabs.Tab.Props;

/**
 * One version of the code: Base UI's Tab, a `button` named by its text, in
 * medium weight while active.
 */
export function CodeBlockTab(props: CodeBlockTabProps): React.ReactElement {
  const { className, children, ...rest } = props;
  return (
    <BaseUITabs.Tab {...rest} className={mergeClassName('st-CodeBlockTab', className)}>
      <span className="st-CodeBlockTabLabel">{children}</span>
      {/* Reserves the medium label's width; hidden from assistive technology too. */}
      <span className="st-CodeBlockTabLabelHidden" aria-hidden>
        {children}
      </span>
    </BaseUITabs.Tab>
  );
}

// Tab panel

export type CodeBlockTabPanelProps = BaseUITabs.Panel.Props;

/**
 * The code of one tab, mounted while its tab is active: Base UI's Tabs
 * panel, a `div` around CodeBlock.Content. Out of the tab order, since the
 * content is in it.
 */
export function CodeBlockTabPanel(props: CodeBlockTabPanelProps): React.ReactElement {
  const { className, ...rest } = props;
  return (
    <BaseUITabs.Panel
      tabIndex={-1}
      {...rest}
      className={mergeClassName('st-CodeBlockTabPanel', className)}
    />
  );
}
