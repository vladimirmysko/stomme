import type { Metadata } from 'next';
import { Box, Code, Flex, Separator, separatorSizes, Text } from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Separator' };

const toc = [
  { id: 'size', title: 'Size' },
  { id: 'colour', title: 'Colour' },
  { id: 'orientation', title: 'Orientation' },
  { id: 'decorative', title: 'Decorative' },
] as const;

const colors = ['indigo', 'cyan', 'orange', 'crimson'] as const;
const links = ['Themes', 'Primitives', 'Icons', 'Colours'] as const;

export default function SeparatorPage() {
  return (
    <DocsPage title="Separator" description="A line between pieces of content." toc={toc}>
      <Demo>
        <Box>
          <Text size="2">Tools for building high-quality, accessible UI.</Text>
          <Separator my="3" size="4" />
          <Flex gap="3" align="center">
            {links.map((link, index) => (
              <Flex key={link} gap="3" align="center">
                {index > 0 && <Separator orientation="vertical" />}
                <Text size="2">{link}</Text>
              </Flex>
            ))}
          </Flex>
        </Box>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { Separator } from '@vladimirmysko/stomme';

<Separator my="3" size="4" />
`}</CodeBlock>
      <P>
        Base UI&rsquo;s Separator, rendered as a <Code>span</Code> so it can sit inside a paragraph,
        as in Radix.
      </P>

      <Section {...toc[0]}>
        <P>
          <Code>1</Code> to <Code>3</Code> are 16px, 32px and 64px long; <Code>4</Code> fills the
          width or height of its container. <Code>size</Code> is responsive; <Code>1</Code> by
          default.
        </P>
        <Demo layout="stretch">
          <Flex direction="column" gap="4">
            {separatorSizes.map((size) => (
              <Separator key={size} size={size} />
            ))}
          </Flex>
        </Demo>
        <Demo>
          <Flex gap="4" align="center" height="96px">
            {separatorSizes.map((size) => (
              <Separator key={size} size={size} orientation="vertical" />
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          The line is <Code>gray</Code> unless given a <Code>color</Code>, whatever the
          Theme&rsquo;s accent.
        </P>
        <Demo layout="stretch">
          <Flex direction="column" gap="3">
            {colors.map((color) => (
              <Separator key={color} color={color} size="4" />
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>
          <Code>horizontal</Code> (the default) or <Code>vertical</Code>, responsive. A vertical
          separator of size <Code>4</Code> takes the height of its container, so a row needs one.
        </P>
        <Demo>
          <Flex gap="4" align="center">
            <Separator orientation="horizontal" />
            <Separator orientation="vertical" />
          </Flex>
        </Demo>
        <Demo layout="stretch">
          <Flex direction={{ initial: 'column', sm: 'row' }} gap="3" height={{ sm: '64px' }}>
            <Box flexGrow="1">
              <Text size="2">Stacked on narrow screens.</Text>
            </Box>
            <Separator orientation={{ initial: 'horizontal', sm: 'vertical' }} size="4" />
            <Box flexGrow="1">
              <Text size="2">Side by side from 768px.</Text>
            </Box>
          </Flex>
        </Demo>
        <CodeBlock>{`
<Flex direction={{ initial: 'column', sm: 'row' }} gap="3" height={{ sm: '64px' }}>
  <Box flexGrow="1">…</Box>
  <Separator orientation={{ initial: 'horizontal', sm: 'vertical' }} size="4" />
  <Box flexGrow="1">…</Box>
</Flex>
`}</CodeBlock>
      </Section>

      <Section {...toc[3]}>
        <P>
          A separator is decorative by default: it has no role and assistive technology skips it.
          Where the line divides the page into parts a reader should know about, pass{' '}
          <Code>decorative={'{false}'}</Code>: it becomes a <Code>separator</Code> with an{' '}
          <Code>aria-orientation</Code>. That attribute can&rsquo;t change with the viewport, so a
          responsive orientation reports the one at the smallest width.
        </P>
        <CodeBlock>{`
<Separator decorative={false} size="4" />
`}</CodeBlock>
      </Section>
    </DocsPage>
  );
}
