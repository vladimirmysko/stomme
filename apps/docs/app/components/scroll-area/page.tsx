import type { Metadata } from 'next';
import {
  Box,
  Code,
  Flex,
  Heading,
  ScrollArea,
  scrollAreaSizes,
  scrollAreaTypes,
  Text,
  themeRadii,
} from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Scroll Area' };

const toc = [
  { id: 'size', title: 'Size' },
  { id: 'radius', title: 'Radius' },
  { id: 'scrollbars', title: 'Scrollbars' },
  { id: 'type', title: 'Type' },
  { id: 'the-viewport', title: 'The viewport' },
] as const;

/** A few paragraphs, tall enough to scroll in the examples' frames. */
function Article() {
  return (
    <Box p="2" pr="5">
      <Heading size="4" mb="2">
        Notes on scrolling
      </Heading>
      <Flex direction="column" gap="3">
        <Text render={<p />} size="2">
          A scroll area keeps the browser&rsquo;s own scrolling: the wheel, the trackpad, touch, the
          keyboard and scroll snapping all work as they do anywhere else on the page. Only the
          scrollbars are drawn by Stomme, thin and over the content, so they take no room from it.
        </Text>
        <Text render={<p />} size="2">
          Native scrollbars differ from one system to the next, and some take a strip of the layout
          that changes as content grows. Drawn bars look the same everywhere and can follow the
          Theme&rsquo;s gray, radius and spacing.
        </Text>
        <Text render={<p />} size="2">
          A bar shows only when there is something to scroll on its axis. The thumb can be dragged,
          and a press on the track jumps to that point, as on a native bar.
        </Text>
        <Text render={<p />} size="2">
          Give the area a height, or a maximum height, through <Code>style</Code> or its container:
          it fills what it is given and scrolls the rest.
        </Text>
      </Flex>
    </Box>
  );
}

/** A row wider than the examples' frames, to scroll sideways. */
function Wide() {
  return (
    <Flex gap="3" p="2" pb="4" width="max-content">
      {Array.from({ length: 12 }, (_, index) => (
        <Flex
          key={index}
          align="center"
          justify="center"
          width="96px"
          height="64px"
          style={{ borderRadius: 'var(--radius-3)', backgroundColor: 'var(--gray-a3)' }}
        >
          <Text size="2" color="gray">
            {index + 1}
          </Text>
        </Flex>
      ))}
    </Flex>
  );
}

export default function ScrollAreaPage() {
  return (
    <DocsPage
      title="Scroll Area"
      description="Native scrolling with thin overlay scrollbars, on Base UI's ScrollArea."
      toc={toc}
    >
      <Demo layout="stretch">
        <ScrollArea type="always" scrollbars="vertical" style={{ height: 180 }}>
          <Article />
        </ScrollArea>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { ScrollArea } from '@vladimirmysko/stomme';

<ScrollArea type="always" scrollbars="vertical" style={{ height: 180 }}>
  {/* … */}
</ScrollArea>
`}</CodeBlock>
      <P>
        The root fills its container, so give it a height (or a maximum height) through{' '}
        <Code>style</Code>, <Code>className</Code> or the element around it. <Code>className</Code>,{' '}
        <Code>style</Code>, <Code>render</Code> and the margin props go to the root; the children go
        inside the viewport, the element that scrolls.
      </P>

      <Section {...toc[0]}>
        <P>
          The scrollbars&rsquo; thickness: 4, 8 or 12px. <Code>size</Code> is responsive;{' '}
          <Code>1</Code> by default.
        </P>
        <Demo layout="stretch">
          <Flex direction="column" gap="4">
            {scrollAreaSizes.map((size) => (
              <ScrollArea key={size} size={size} type="always" scrollbars="horizontal">
                <Wide />
              </ScrollArea>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          The scrollbars&rsquo; corners, for this area only; the Theme&rsquo;s radius by default.
        </P>
        <Demo layout="stretch">
          <Flex direction="column" gap="4">
            {themeRadii.map((radius) => (
              <ScrollArea
                key={radius}
                radius={radius}
                size="3"
                type="always"
                scrollbars="horizontal"
              >
                <Wide />
              </ScrollArea>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>
          <Code>vertical</Code>, <Code>horizontal</Code> or <Code>both</Code> (the default). The
          other axis doesn&rsquo;t scroll: what overflows it is clipped.
        </P>
        <Demo layout="stretch">
          <Flex direction="column" gap="4">
            <ScrollArea type="always" scrollbars="vertical" style={{ height: 120 }}>
              <Article />
            </ScrollArea>
            <ScrollArea type="always" scrollbars="horizontal">
              <Wide />
            </ScrollArea>
            <ScrollArea type="always" scrollbars="both" style={{ height: 160 }}>
              <Box width="720px">
                <Article />
              </Box>
            </ScrollArea>
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <P>
          When the scrollbars show. <Code>hover</Code> (the default): while the pointer is over the
          area or it scrolls. <Code>scroll</Code>: while it scrolls, or the pointer is on the bar.{' '}
          <Code>auto</Code>: whenever the content overflows. <Code>always</Code>: even when it
          doesn&rsquo;t, as an empty track.
        </P>
        <Demo layout="stretch">
          <Flex gap="4" wrap="wrap">
            {scrollAreaTypes.map((type) => (
              <Flex key={type} direction="column" gap="2" flexGrow="1" flexBasis="200px">
                <Text size="2" weight="medium">
                  {type}
                </Text>
                <Box style={{ height: 140, boxShadow: 'inset 0 0 0 1px var(--gray-a5)' }}>
                  <ScrollArea type={type} scrollbars="vertical">
                    <Article />
                  </ScrollArea>
                </Box>
              </Flex>
            ))}
          </Flex>
        </Demo>
        <P>
          <Code>scrollHideDelay</Code> keeps the bars for that many milliseconds after the pointer
          leaves (<Code>hover</Code>) or scrolling stops (<Code>scroll</Code>): <Code>0</Code> and{' '}
          <Code>600</Code> by default. Base UI marks an area as scrolling until 500ms after the last
          scroll event, so under <Code>scroll</Code> the delay is at least that.
        </P>
        <CodeBlock>{`
<ScrollArea type="scroll" scrollHideDelay={1200}>
  {/* … */}
</ScrollArea>
`}</CodeBlock>
      </Section>

      <Section {...toc[4]}>
        <P>
          <Code>ref</Code> and every other prop go to the viewport, so a ref reads or sets the
          scroll position, and <Code>onScroll</Code> listens to it. The viewport takes the keyboard
          focus while there is something to scroll; name it, and make it a landmark if it holds a
          section of the page, so a screen reader can announce what it is.
        </P>
        <CodeBlock>{`
const viewport = React.useRef<HTMLDivElement>(null);

<ScrollArea ref={viewport} role="region" aria-label="Release notes" style={{ maxHeight: 320 }}>
  {/* … */}
</ScrollArea>;

viewport.current?.scrollTo({ top: 0, behavior: 'smooth' });
`}</CodeBlock>
      </Section>
    </DocsPage>
  );
}
