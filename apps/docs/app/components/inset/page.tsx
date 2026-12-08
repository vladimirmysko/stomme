/* eslint-disable @next/next/no-img-element -- the demos show Inset around a plain img. */
import type { Metadata } from 'next';
import type * as React from 'react';
import {
  Box,
  Button,
  Code,
  Dialog,
  Flex,
  HoverCard,
  Inset,
  insetSides,
  Link,
  Strong,
  Text,
} from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Inset' };

const toc = [
  { id: 'side', title: 'Side' },
  { id: 'clip', title: 'Clip' },
  { id: 'padding', title: 'Padding' },
  { id: 'containers', title: 'Containers' },
] as const;

const photo =
  'https://images.unsplash.com/photo-1617050318658-a9a3175e34cb?&auto=format&fit=crop&w=600&q=80';

const imageStyle = {
  display: 'block',
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  backgroundColor: 'var(--gray-5)',
} as const;

/*
 * Stomme has no Card yet, so the demos frame Inset in a panel that sets the
 * same properties a card will: what the Containers section describes.
 */
const panelStyle = {
  '--inset-padding-top': 'calc(var(--space-4) - 1px)',
  '--inset-padding-right': 'calc(var(--space-4) - 1px)',
  '--inset-padding-bottom': 'calc(var(--space-4) - 1px)',
  '--inset-padding-left': 'calc(var(--space-4) - 1px)',
  '--inset-border-width': '1px',
  '--inset-border-radius': 'var(--radius-4)',
  boxSizing: 'border-box',
  padding: 'calc(var(--space-4) - 1px)',
  border: '1px solid var(--gray-a6)',
  borderRadius: 'var(--radius-4)',
  backgroundColor: 'var(--color-panel-solid)',
} as React.CSSProperties;

function Panel({ children, width = '240px' }: { children: React.ReactNode; width?: string }) {
  return (
    <Box width={width} style={panelStyle}>
      {children}
    </Box>
  );
}

function Caption() {
  return (
    <Text render={<p />} size="3">
      <Strong>Typography</Strong> is the art and technique of arranging type to make written
      language legible, readable and appealing when displayed.
    </Text>
  );
}

export default function InsetPage() {
  return (
    <DocsPage
      title="Inset"
      description="Content that bleeds into the padding of its container, such as an image at the top of a card."
      toc={toc}
    >
      <Demo>
        <Panel>
          <Inset clip="padding-box" side="top" pb="current">
            <img src={photo} alt="Bold typography" style={{ ...imageStyle, height: 140 }} />
          </Inset>
          <Caption />
        </Panel>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { Inset } from '@vladimirmysko/stomme';

<Inset clip="padding-box" side="top" pb="current">
  <img
    src="…"
    alt="Bold typography"
    style={{ display: 'block', width: '100%', height: 140, objectFit: 'cover' }}
  />
</Inset>
`}</CodeBlock>
      <P>
        Base UI has no inset primitive, so this is a plain element built on Base UI&rsquo;s{' '}
        <Code>useRender</Code>, as Box is: a <Code>div</Code>, or whatever <Code>render</Code>{' '}
        gives. It pulls itself out with negative margins by its container&rsquo;s padding, clips its
        content to the container&rsquo;s corners, and is a server component. The margin props add to
        the bleed.
      </P>

      <Section {...toc[0]}>
        <P>
          <Code>side</Code> picks the edges to bleed over. <Code>&quot;all&quot;</Code>, the
          default, fills the container; <Code>&quot;top&quot;</Code>,{' '}
          <Code>&quot;bottom&quot;</Code>, <Code>&quot;left&quot;</Code> and{' '}
          <Code>&quot;right&quot;</Code> also take the two edges beside them, and{' '}
          <Code>&quot;x&quot;</Code> and <Code>&quot;y&quot;</Code> take a pair. Left and right are
          physical, as the margin props are. It is responsive.
        </P>
        <Demo>
          <Flex gap="4" wrap="wrap" justify="center" align="end">
            {insetSides.map((side) => (
              <Flex key={side} direction="column" align="center" gap="2">
                <Panel width="120px">
                  <Inset side={side} clip="padding-box">
                    <img src={photo} alt="" style={{ ...imageStyle, height: 80 }} />
                  </Inset>
                </Panel>
                <Text size="1" color="gray">
                  {side}
                </Text>
              </Flex>
            ))}
          </Flex>
        </Demo>
        <Demo>
          <Panel width="min(400px, 100%)">
            <Flex direction={{ initial: 'column', sm: 'row' }} gap="4">
              <Inset
                side={{ initial: 'top', sm: 'left' }}
                clip="padding-box"
                style={{ flexShrink: 0 }}
              >
                <Box
                  width={{ initial: 'auto', sm: '140px' }}
                  height={{ initial: '120px', sm: '100%' }}
                >
                  <img src={photo} alt="" style={imageStyle} />
                </Box>
              </Inset>
              <Caption />
            </Flex>
          </Panel>
        </Demo>
        <CodeBlock>{`
<Inset side={{ initial: 'top', sm: 'left' }} clip="padding-box">…</Inset>
`}</CodeBlock>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>clip=&quot;border-box&quot;</Code>, the default, stops at the inside of the
          container&rsquo;s border, so the border shows around the content.{' '}
          <Code>&quot;padding-box&quot;</Code> runs under the border to the container&rsquo;s outer
          edge, for an image that fills the card. It is responsive.
        </P>
        <Demo>
          <Flex gap="4" wrap="wrap" justify="center">
            {(['border-box', 'padding-box'] as const).map((clip) => (
              <Flex key={clip} direction="column" align="center" gap="2">
                <Panel width="160px">
                  <Inset side="top" clip={clip}>
                    <img src={photo} alt="" style={{ ...imageStyle, height: 100 }} />
                  </Inset>
                </Panel>
                <Text size="1" color="gray">
                  {clip}
                </Text>
              </Flex>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>
          The padding props, <Code>p</Code>, <Code>px</Code>, <Code>py</Code>, <Code>pt</Code>,{' '}
          <Code>pr</Code>, <Code>pb</Code> and <Code>pl</Code>, take{' '}
          <Code>&quot;current&quot;</Code> or <Code>&quot;0&quot;</Code>.{' '}
          <Code>&quot;current&quot;</Code> gives back the padding the bleed took, so text inside
          lines up with the content around it; the demo above uses{' '}
          <Code>pb=&quot;current&quot;</Code> to keep the space below the image. They are
          responsive.
        </P>
        <Demo>
          <Panel width="280px">
            <Text render={<p />} size="2" mb="3">
              Recent changes
            </Text>
            <Inset side="x" px="current" py="0" style={{ backgroundColor: 'var(--gray-a3)' }}>
              <Box py="2">
                <Text render={<p />} size="2" color="gray">
                  The row bleeds to the edges of the panel; its text stays in line with the title.
                </Text>
              </Box>
            </Inset>
          </Panel>
        </Demo>
        <CodeBlock>{`
<Inset side="x" px="current">…</Inset>
`}</CodeBlock>
      </Section>

      <Section {...toc[3]}>
        <P>
          Inset reads its container&rsquo;s padding from custom properties, which Dialog, Hover Card
          and the cards set. Anything else can be a container by setting them too:
        </P>
        <CodeBlock lang="css">{`
.my-panel {
  padding: 16px;
  border: 1px solid var(--gray-a6);
  border-radius: var(--radius-4);

  /* The padding inside the border, on each edge. */
  --inset-padding-top: 15px;
  --inset-padding-right: 15px;
  --inset-padding-bottom: 15px;
  --inset-padding-left: 15px;
  --inset-border-width: 1px;
  --inset-border-radius: var(--radius-4);
}
`}</CodeBlock>
        <Demo>
          <Flex gap="4" align="center">
            <Dialog.Root>
              <Dialog.Trigger render={<Button variant="soft" />}>Open dialog</Dialog.Trigger>
              <Dialog.Content maxWidth="400px">
                <Inset side="top" mb="4">
                  <img src={photo} alt="" style={{ ...imageStyle, height: 180 }} />
                </Inset>
                <Dialog.Title>Typography</Dialog.Title>
                <Dialog.Description size="2" mb="4">
                  The art and technique of arranging type.
                </Dialog.Description>
                <Flex justify="end">
                  <Dialog.Close render={<Button variant="soft" color="gray" />}>Close</Dialog.Close>
                </Flex>
              </Dialog.Content>
            </Dialog.Root>
            <Text>
              <HoverCard.Root>
                <HoverCard.Trigger render={<Link href="#containers" />}>
                  Hover for a card
                </HoverCard.Trigger>
                <HoverCard.Content width="240px">
                  <Inset side="top" pb="current">
                    <img src={photo} alt="" style={{ ...imageStyle, height: 100 }} />
                  </Inset>
                  <Text render={<p />} size="2">
                    Its padding comes from the hover card&rsquo;s size.
                  </Text>
                </HoverCard.Content>
              </HoverCard.Root>
            </Text>
          </Flex>
        </Demo>
      </Section>
    </DocsPage>
  );
}
