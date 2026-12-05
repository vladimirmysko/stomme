import type { Metadata } from 'next';
import {
  Box,
  Code,
  Em,
  Flex,
  Kbd,
  Link,
  Quote,
  Strong,
  Text,
  textSizes,
} from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Text' };

const toc = [
  { id: 'size', title: 'Size' },
  { id: 'weight-and-colour', title: 'Weight and colour' },
  { id: 'truncate', title: 'Truncate' },
  { id: 'inline-elements', title: 'Inline elements' },
] as const;

export default function TextPage() {
  return (
    <DocsPage
      title="Text"
      description="Text in the type scale. It renders a span; render a paragraph, label or div through the render prop."
      toc={toc}
    >
      <Section {...toc[0]}>
        <P>
          <Code>size</Code> is a step of the type scale, <Code>&quot;1&quot;</Code> to{' '}
          <Code>&quot;9&quot;</Code>. Without it, Text inherits the size around it.
        </P>
        <CodeBlock>{`
import { Text } from '@vladimirmysko/stomme';

<Text render={<p />} size="3">…</Text>
`}</CodeBlock>
        <Demo layout="stretch">
          <Flex direction="column" gap="2">
            {textSizes.map((size) => (
              <Text key={size} size={size} truncate render={<div />}>
                {size}. The quick brown fox jumps over the lazy dog
              </Text>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>weight</Code> is <Code>light</Code>, <Code>regular</Code>, <Code>medium</Code> or{' '}
          <Code>bold</Code>. <Code>color</Code> takes any accent colour, and{' '}
          <Code>highContrast</Code> darkens it for small type.
        </P>
        <Demo>
          <Text weight="light">Light</Text>
          <Text weight="regular">Regular</Text>
          <Text weight="medium">Medium</Text>
          <Text weight="bold">Bold</Text>
          <Text color="crimson">Crimson</Text>
          <Text color="crimson" highContrast>
            Crimson, high contrast
          </Text>
          <Text color="gray">Gray</Text>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>
          <Code>truncate</Code> keeps the text on one line and ends it with an ellipsis.
        </P>
        <Demo>
          <Box maxWidth="240px">
            <Text render={<p />} truncate>
              This sentence is far too long to fit in two hundred and forty pixels.
            </Text>
          </Box>
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <P>
          <Code>Strong</Code>, <Code>Em</Code>, <Code>Quote</Code>, <Code>Code</Code>,{' '}
          <Code>Kbd</Code> and <Code>Link</Code> sit inside running text and take its size.
        </P>
        <Demo layout="stretch">
          <Text render={<p />} size="3">
            Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to search, or <Kbd variant="soft">Shift</Kbd> +{' '}
            <Kbd variant="soft">?</Kbd> for shortcuts. <Strong>Strong text</Strong> stands out,{' '}
            <Em>emphasis</Em> leans, and <Quote>a short quote</Quote> keeps its marks. Install with{' '}
            <Code>bun add @vladimirmysko/stomme</Code>, then read the{' '}
            <Link href="#size">guide</Link>.
          </Text>
        </Demo>
      </Section>
    </DocsPage>
  );
}
