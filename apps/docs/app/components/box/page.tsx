import type { Metadata } from 'next';
import { Box, Code, Flex } from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';
import { Tile } from '../../_components/examples';

export const metadata: Metadata = { title: 'Box' };

const toc = [
  { id: 'usage', title: 'Usage' },
  { id: 'responsive-props', title: 'Responsive props' },
  { id: 'another-element', title: 'Another element' },
] as const;

export default function BoxPage() {
  return (
    <DocsPage
      title="Box"
      description="The most basic layout element: a div with the layout and margin props. Flex, Grid and Container build on it."
      toc={toc}
    >
      <Section {...toc[0]}>
        <P>
          Box takes the props every layout component shares: padding (<Code>p</Code>,{' '}
          <Code>px</Code>, <Code>pt</Code>…), margin (<Code>m</Code>, <Code>mx</Code>,{' '}
          <Code>mt</Code>…), size (<Code>width</Code>, <Code>maxWidth</Code>, <Code>minHeight</Code>
          …), position, overflow and the flex and grid child props. Space props take a step of the
          space scale, <Code>&quot;1&quot;</Code> to <Code>&quot;9&quot;</Code>; size props take any
          CSS length.
        </P>
        <CodeBlock>{`
import { Box } from '@vladimirmysko/stomme';

<Box p="4" maxWidth="320px">…</Box>
`}</CodeBlock>
        <Demo layout="stretch">
          <Box maxWidth="320px">
            <Tile>maxWidth=&quot;320px&quot;</Tile>
          </Box>
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          Any prop can change with the viewport: pass an object of values per breakpoint,{' '}
          <Code>initial</Code>, <Code>xs</Code> (520px), <Code>sm</Code> (768px), <Code>md</Code>{' '}
          (1024px), <Code>lg</Code> (1280px) and <Code>xl</Code> (1640px). Each value applies from
          its breakpoint up. Box is a server component: the values become classes, not inline
          styles.
        </P>
        <CodeBlock>{`<Box flexGrow="1" display={{ initial: 'none', sm: 'block' }} />`}</CodeBlock>
        <Demo layout="stretch">
          <Flex gap="3">
            <Tile>fixed</Tile>
            <Box flexGrow="1">
              <Tile>flexGrow=&quot;1&quot;</Tile>
            </Box>
            <Box display={{ initial: 'none', sm: 'block' }}>
              <Tile>hidden below sm</Tile>
            </Box>
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>
          Box renders a <Code>div</Code>. Render another element through the <Code>render</Code>{' '}
          prop; its own props are merged with Box&apos;s.
        </P>
        <CodeBlock>{`<Box render={<section id="intro" />} mb="8">…</Box>`}</CodeBlock>
      </Section>
    </DocsPage>
  );
}
