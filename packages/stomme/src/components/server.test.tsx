// @vitest-environment node
import { describe, expect, it } from 'vitest';

import { AspectRatio } from './aspect-ratio/aspect-ratio';
import { Badge } from './badge/badge';
import { Blockquote } from './blockquote/blockquote';
import { CalloutIcon, CalloutRoot, CalloutText } from './callout/callout';
import { Box } from './box/box';
import { Card } from './card/card';
import { Code } from './code/code';
import {
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockRoot,
  CodeBlockTitle,
} from './code-block/code-block';
import { Container } from './container/container';
import { DataListItem, DataListLabel, DataListRoot, DataListValue } from './data-list/data-list';
import { Em } from './em/em';
import { Flex } from './flex/flex';
import { Grid } from './grid/grid';
import { Heading } from './heading/heading';
import { Inset } from './inset/inset';
import { Kbd } from './kbd/kbd';
import { Link } from './link/link';
import { Quote } from './quote/quote';
import { Spinner } from './spinner/spinner';
import { Strong } from './strong/strong';
import {
  TableBody,
  TableCell,
  TableColumnHeaderCell,
  TableHeader,
  TableRow,
  TableRowHeaderCell,
} from './table/table';
import { Text } from './text/text';
import { VisuallyHidden } from './visually-hidden/visually-hidden';
import * as icons from '../icons';

/*
 * The layout, typography and static components (AspectRatio, Inset, Spinner,
 * VisuallyHidden, icons, Card, Callout, DataList, CodeBlock but its copy button, the parts of Table inside the
 * table) have no 'use client' and must stay server components. Calling one as
 * a plain function, outside any React render, throws if it calls a hook. Without `document`, Base UI's `useRender`
 * calls none.
 */
describe('components on the server', () => {
  it.each([
    ['Box', Box],
    ['Flex', Flex],
    ['Grid', Grid],
    ['Container', Container],
    ['Text', Text],
    ['Heading', Heading],
    ['Blockquote', Blockquote],
    ['Code', Code],
    ['Kbd', Kbd],
    ['Link', Link],
    ['Badge', Badge],
  ] as const)('%s renders without hooks', (_name, Component) => {
    expect(typeof document).toBe('undefined');
    const element = Component({ mt: '3', children: 'x' });
    const { className } = element.props as { className: string };
    expect(className).toContain('st-r-mt-3');
  });

  it.each([
    ['Em', Em],
    ['Quote', Quote],
    ['Strong', Strong],
  ] as const)('%s renders without hooks', (_name, Component) => {
    const element = Component({ wrap: 'pretty', children: 'x' });
    const { className } = element.props as { className: string };
    expect(className).toContain('st-r-tw-pretty');
  });

  it('renders Spinner, VisuallyHidden and the icons without hooks', () => {
    // Spinner renders an inner component; calling that one checks it too.
    const spinner = Spinner({ mt: '3' });
    const leaves = (spinner.type as (props: object) => React.ReactElement)(spinner.props as object);
    expect((leaves.props as { className: string }).className).toContain('st-r-mt-3');
    expect(VisuallyHidden({ children: 'x' }).type).toBe('span');
    for (const Icon of Object.values(icons)) {
      expect(Icon({}).type).toBeTypeOf('function');
    }
  });

  it('renders the parts of Table inside the table without hooks', () => {
    expect(TableHeader({}).type).toBe('thead');
    expect(TableBody({}).type).toBe('tbody');
    expect((TableRow({ align: 'center' }).props as { className: string }).className).toBe(
      'st-TableRow st-r-va-center',
    );
    expect((TableCell({ p: '2' }).props as { className: string }).className).toBe(
      'st-TableCell st-r-p-2',
    );
    expect((TableColumnHeaderCell({}).props as { scope: string }).scope).toBe('col');
    expect((TableRowHeaderCell({}).props as { scope: string }).scope).toBe('row');
  });

  it('renders the parts of CodeBlock but the copy button without hooks', () => {
    expect((CodeBlockRoot({ mt: '3' }).props as { className: string }).className).toBe(
      'st-CodeBlockRoot st-variant-surface st-r-size-2 st-r-mt-3',
    );
    expect(CodeBlockHeader({}).type).toBe('div');
    expect(CodeBlockTitle({}).type).toBe('figcaption');
    const content = CodeBlockContent({ children: 'a\nb', lineNumbers: true });
    expect(content.type).toBe('pre');
    expect((content.props as { className: string }).className).toBe(
      'st-CodeBlockContent st-line-numbers',
    );
  });

  it('renders the parts of Callout without hooks', () => {
    expect((CalloutRoot({ mt: '3' }).props as { className: string }).className).toBe(
      'st-CalloutRoot st-variant-soft st-r-size-2 st-r-mt-3',
    );
    expect(CalloutIcon({}).type).toBe('div');
    // Callout.Text renders a Text; calling that one checks it too.
    const text = CalloutText({ children: 'x' });
    const leaf = (text.type as (props: object) => React.ReactElement)(text.props as object);
    expect(leaf.type).toBe('p');
    expect((leaf.props as { className: string }).className).toBe('st-Text st-CalloutText');
  });

  it('renders the parts of DataList without hooks', () => {
    expect((DataListRoot({}).props as { className: string }).className).toBe(
      'st-Text st-DataListRoot st-r-orientation-horizontal st-r-size-2',
    );
    expect(DataListRoot({}).type).toBe('dl');
    expect((DataListItem({ align: 'center' }).props as { className: string }).className).toBe(
      'st-DataListItem st-r-ai-center',
    );
    expect(DataListLabel({}).type).toBe('dt');
    expect(DataListValue({}).type).toBe('dd');
  });

  it('renders AspectRatio without hooks', () => {
    const element = AspectRatio({ ratio: 2 });
    expect(element.type).toBe('div');
    expect((element.props as { className: string }).className).toBe('st-AspectRatio st-r-ratio');
  });

  it('renders Card without hooks', () => {
    const element = Card({ size: '3', variant: 'ghost' });
    expect(element.type).toBe('div');
    expect((element.props as { className: string }).className).toBe(
      'st-BaseCard st-Card st-variant-ghost st-r-size-3',
    );
  });

  it('renders Inset without hooks', () => {
    const element = Inset({ side: 'top', pb: 'current' });
    expect(element.type).toBe('div');
    expect((element.props as { className: string }).className).toBe(
      'st-Inset st-r-side-top st-r-pb-current',
    );
  });

  it('renders the default element', () => {
    expect(Heading({ children: 'x' }).type).toBe('h1');
    expect(Link({ href: '/', children: 'x' }).type).toBe('a');
  });

  it('calls a render function on the server', () => {
    const element = Box({ p: '1', render: (props) => <section {...props} /> });
    expect(element.type).toBe('section');
  });
});
