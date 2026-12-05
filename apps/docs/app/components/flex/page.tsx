import type { Metadata } from 'next';
import { Box, Code, Flex } from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';
import { Tile } from '../../_components/examples';

export const metadata: Metadata = { title: 'Flex' };

const toc = [
  { id: 'usage', title: 'Usage' },
  { id: 'direction', title: 'Direction' },
  { id: 'alignment', title: 'Alignment' },
] as const;

export default function FlexPage() {
  return (
    <DocsPage
      title="Flex"
      description="A flexbox container: a Box with display: flex and props for direction, alignment, wrapping and gaps."
      toc={toc}
    >
      <Section {...toc[0]}>
        <P>
          <Code>gap</Code>, <Code>gapX</Code> and <Code>gapY</Code> take a step of the space scale.
          Children take Box&apos;s flex props, such as <Code>flexGrow</Code>.
        </P>
        <CodeBlock>{`
import { Box, Flex } from '@vladimirmysko/stomme';

<Flex gap="3">
  <Tile>fixed</Tile>
  <Box flexGrow="1"><Tile>grows</Tile></Box>
  <Tile>fixed</Tile>
</Flex>
`}</CodeBlock>
        <Demo layout="stretch">
          <Flex gap="3">
            <Tile>fixed</Tile>
            <Box flexGrow="1">
              <Tile>grows</Tile>
            </Box>
            <Tile>fixed</Tile>
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>direction</Code> is <Code>row</Code>, <Code>column</Code> or their reverses. Like
          every layout prop it can change per breakpoint: this example stacks below <Code>sm</Code>.
        </P>
        <CodeBlock>{`<Flex direction={{ initial: 'column', sm: 'row' }} gap="3">`}</CodeBlock>
        <Demo layout="stretch">
          <Flex direction={{ initial: 'column', sm: 'row' }} gap="3">
            <Tile>one</Tile>
            <Box flexGrow="1">
              <Tile>two</Tile>
            </Box>
            <Tile>three</Tile>
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>
          <Code>align</Code> sets <Code>align-items</Code> (<Code>start</Code>, <Code>center</Code>,{' '}
          <Code>end</Code>, <Code>baseline</Code>, <Code>stretch</Code>); <Code>justify</Code> sets{' '}
          <Code>justify-content</Code> (<Code>start</Code>, <Code>center</Code>, <Code>end</Code>,{' '}
          <Code>between</Code>); <Code>wrap</Code> lets items wrap onto new lines.
        </P>
        <CodeBlock>{`<Flex align="center" justify="between">`}</CodeBlock>
        <Demo layout="stretch">
          <Flex align="center" justify="between" gap="3" minHeight="96px">
            <Tile>start</Tile>
            <Box width="160px">
              <Tile>
                taller
                <br />
                tile
              </Tile>
            </Box>
            <Tile>end</Tile>
          </Flex>
        </Demo>
      </Section>
    </DocsPage>
  );
}
