// @vitest-environment node
import { describe, expect, it } from 'vitest';

import { Box } from './box/box';
import { Container } from './container/container';
import { Flex } from './flex/flex';
import { Grid } from './grid/grid';

/*
 * The layout components have no 'use client' and must stay server components.
 * Calling one as a plain function, outside any React render, throws if it calls
 * a hook. Without `document`, Base UI's `useRender` calls none.
 * See docs/decisions/0006-layout-components.md.
 */
describe('layout components on the server', () => {
  it.each([
    ['Box', Box],
    ['Flex', Flex],
    ['Grid', Grid],
    ['Container', Container],
  ] as const)('%s renders without hooks', (_name, Component) => {
    expect(typeof document).toBe('undefined');
    const element = Component({ p: '3', children: 'x' });
    const { className } = element.props as { className: string };
    expect(className).toContain('st-r-p-3');
  });

  it('calls a render function on the server', () => {
    const element = Box({ p: '1', render: (props) => <section {...props} /> });
    expect(element.type).toBe('section');
  });
});
