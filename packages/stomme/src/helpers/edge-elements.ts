import * as React from 'react';

/**
 * Whether `children` start and end with an element (an icon, say) next to
 * other content. CSS can't tell: `:first-child` skips text nodes, so in
 * `<Icon /> Save` the icon is both the first and the last element. Fragments
 * are looked through; `null`, booleans and whitespace-only text are skipped,
 * as a flex container doesn't lay them out. A lone element is neither.
 */
export function edgeElements(children: React.ReactNode): { start: boolean; end: boolean } {
  const items = flatten(children);
  if (items.length < 2) return { start: false, end: false };
  return {
    start: React.isValidElement(items[0]),
    end: React.isValidElement(items.at(-1)),
  };
}

function flatten(children: React.ReactNode): React.ReactNode[] {
  return React.Children.toArray(children).flatMap((child) => {
    if (
      React.isValidElement<{ children?: React.ReactNode }>(child) &&
      child.type === React.Fragment
    )
      return flatten(child.props.children);
    if (typeof child === 'string' && child.trim() === '') return [];
    return [child];
  });
}
