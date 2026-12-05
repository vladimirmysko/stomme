/* eslint-disable @next/next/no-img-element -- the demos show AspectRatio around a plain img. */
import type { Metadata } from 'next';
import { AspectRatio, Box, Code, Flex, Text } from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Aspect Ratio' };

const toc = [
  { id: 'ratio', title: 'Ratio' },
  { id: 'content', title: 'Content' },
] as const;

const photo =
  'https://images.unsplash.com/photo-1479030160180-b1860951d696?&auto=format&fit=crop&w=1200&q=80';

const imageStyle = {
  display: 'block',
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  borderRadius: 'var(--radius-2)',
} as const;

const ratios = [
  ['1', 1],
  ['4 / 3', 4 / 3],
  ['16 / 9', 16 / 9],
] as const;

export default function AspectRatioPage() {
  return (
    <DocsPage title="Aspect Ratio" description="Content at a set width-to-height ratio." toc={toc}>
      <Demo layout="stretch">
        <Box maxWidth="400px" mx="auto" width="100%">
          <AspectRatio ratio={16 / 8}>
            <img src={photo} alt="Light through a sandstone canyon" style={imageStyle} />
          </AspectRatio>
        </Box>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { AspectRatio } from '@vladimirmysko/stomme';

<AspectRatio ratio={16 / 8}>
  <img
    src="…"
    alt="Light through a sandstone canyon"
    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
  />
</AspectRatio>
`}</CodeBlock>
      <P>
        Base UI has no aspect ratio primitive, so this is a plain element built on Base UI&rsquo;s{' '}
        <Code>useRender</Code>, as Box is: a <Code>div</Code>, or whatever <Code>render</Code>{' '}
        gives. It uses CSS <Code>aspect-ratio</Code> where Radix pads a wrapper, and is a server
        component.
      </P>

      <Section {...toc[0]}>
        <P>
          <Code>ratio</Code> is the width divided by the height, such as <Code>{'{16 / 9}'}</Code>.
          It is responsive; <Code>1</Code>, a square, by default. The element fills the width of its
          container and takes its height from the ratio.
        </P>
        <Demo layout="stretch">
          <Flex gap="4" align="start">
            {ratios.map(([label, ratio]) => (
              <Box key={label} flexGrow="1" flexBasis="0">
                <AspectRatio ratio={ratio}>
                  <img src={photo} alt="" style={imageStyle} />
                </AspectRatio>
                <Text render={<p />} size="1" color="gray" mt="2" align="center">
                  {label}
                </Text>
              </Box>
            ))}
          </Flex>
        </Demo>
        <Demo layout="stretch">
          <Box maxWidth="400px" mx="auto" width="100%">
            <AspectRatio ratio={{ initial: 1, sm: 16 / 9 }}>
              <img src={photo} alt="" style={imageStyle} />
            </AspectRatio>
          </Box>
        </Demo>
        <CodeBlock>{`
<AspectRatio ratio={{ initial: 1, sm: 16 / 9 }}>…</AspectRatio>
`}</CodeBlock>
      </Section>

      <Section {...toc[1]}>
        <P>
          The content keeps its own size: give it <Code>width: 100%</Code> and{' '}
          <Code>height: 100%</Code> to fill the box, with <Code>object-fit: cover</Code> for an
          image or a video. The element is positioned, so content can also be laid over it with{' '}
          <Code>position: absolute</Code> and <Code>inset: 0</Code>. Content taller than the ratio
          allows overflows rather than stretching the box.
        </P>
        <CodeBlock>{`
<AspectRatio ratio={16 / 9}>
  <iframe src="…" title="Map" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
</AspectRatio>
`}</CodeBlock>
      </Section>
    </DocsPage>
  );
}
