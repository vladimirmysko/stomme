/* eslint-disable @next/next/no-img-element -- the demos show Inset around a plain img. */
import type { Metadata } from 'next';
import {
  Avatar,
  Box,
  Card,
  cardSizes,
  cardVariants,
  Code,
  Flex,
  Inset,
  Popover,
  Strong,
  Text,
} from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Card' };

const toc = [
  { id: 'size', title: 'Size' },
  { id: 'variant', title: 'Variant' },
  { id: 'with-inset-content', title: 'With inset content' },
  { id: 'as-a-link', title: 'As a link' },
  { id: 'as-a-trigger', title: 'As a trigger' },
] as const;

const avatar =
  'https://images.unsplash.com/photo-1607346256330-dee7af15f7c5?&w=64&h=64&dpr=2&q=70&crop=focalpoint&fp-x=0.67&fp-y=0.5&fp-z=1.4&fit=crop';

const photo =
  'https://images.unsplash.com/photo-1617050318658-a9a3175e34cb?&auto=format&fit=crop&w=600&q=80';

const avatarSizes = { '1': '3', '2': '4', '3': '5', '4': '6', '5': '7' } as const;
const textSizes = { '1': '2', '2': '3', '3': '4', '4': '5', '5': '6' } as const;

function Person({ size = '1' }: { size?: (typeof cardSizes)[number] }) {
  const text = textSizes[size];
  return (
    <Flex gap={size === '1' ? '3' : '4'} align="center">
      <Avatar size={avatarSizes[size]} src={avatar} radius="full" fallback="T" alt="" />
      <Box>
        <Text render={<div />} size={text} weight="bold">
          Teodros Girmay
        </Text>
        <Text render={<div />} size={text} color="gray">
          Engineering
        </Text>
      </Box>
    </Flex>
  );
}

export default function CardPage() {
  return (
    <DocsPage
      title="Card"
      description="A container that groups related content and actions."
      toc={toc}
    >
      <Demo>
        <Box maxWidth="240px">
          <Card>
            <Person />
          </Card>
        </Box>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { Card } from '@vladimirmysko/stomme';

<Card>…</Card>
`}</CodeBlock>
      <P>
        <Code>Card</Code> is a <Code>div</Code> with the margin props. Base UI has no card, so it is
        built on Base UI&rsquo;s <Code>useRender</Code>, like Box, and runs on the server. Render a
        link, button or label with <Code>render</Code> and the card reacts to hover and press.
      </P>

      <Section {...toc[0]}>
        <P>
          Five sizes, from 12px to 48px of padding, with a larger corner radius as they grow.{' '}
          <Code>size</Code> is responsive; <Code>1</Code> by default.
        </P>
        <Demo>
          <Flex direction="column" align="start" gap="3">
            {cardSizes.map((size) => (
              <Card key={size} size={size}>
                <Person size={size} />
              </Card>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>surface</Code> (the default) has a border, <Code>classic</Code> a shadow and{' '}
          <Code>soft</Code> a grey tint, which Radix&rsquo;s Card doesn&rsquo;t have.{' '}
          <Code>ghost</Code> has none of them, and pulls itself out by its padding, so its content
          lines up with the content around it until it is hovered.
        </P>
        <Demo>
          <Flex direction="column" gap="3" maxWidth="350px" width="100%">
            {cardVariants.map((variant) => (
              <Card key={variant} variant={variant} render={<a href="#variant" />}>
                <Text render={<div />} size="2" weight="bold">
                  Quick start
                </Text>
                <Text render={<div />} size="2" color="gray">
                  Start building your next project in minutes
                </Text>
              </Card>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>
          An <Code>Inset</Code> inside bleeds into the card&rsquo;s padding, such as an image at the
          top.
        </P>
        <Demo>
          <Box maxWidth="240px">
            <Card size="2">
              <Inset clip="padding-box" side="top" pb="current">
                <img
                  src={photo}
                  alt="Bold typography"
                  style={{
                    display: 'block',
                    objectFit: 'cover',
                    width: '100%',
                    height: 140,
                    backgroundColor: 'var(--gray-5)',
                  }}
                />
              </Inset>
              <Text render={<p />} size="3">
                <Strong>Typography</Strong> is the art and technique of arranging type to make
                written language legible, readable and appealing when displayed.
              </Text>
            </Card>
          </Box>
        </Demo>
        <CodeBlock>{`
<Card size="2">
  <Inset clip="padding-box" side="top" pb="current">
    <img src="…" alt="Bold typography" />
  </Inset>
  <Text render={<p />} size="3">…</Text>
</Card>
`}</CodeBlock>
      </Section>

      <Section {...toc[3]}>
        <P>
          With <Code>render</Code>, the card is the link itself: the whole card is pressable and
          shows a focus ring when focused from the keyboard.
        </P>
        <Demo>
          <Box maxWidth="350px">
            <Card render={<a href="#as-a-link" />}>
              <Text render={<div />} size="2" weight="bold">
                Quick start
              </Text>
              <Text render={<div />} size="2" color="gray">
                Start building your next project in minutes
              </Text>
            </Card>
          </Box>
        </Demo>
        <CodeBlock>{`
<Card render={<a href="/quick-start" />}>
  <Text render={<div />} size="2" weight="bold">Quick start</Text>
  <Text render={<div />} size="2" color="gray">
    Start building your next project in minutes
  </Text>
</Card>
`}</CodeBlock>
      </Section>

      <Section {...toc[4]}>
        <P>
          A card rendered as a button can open a popup. It keeps its hover look while the popup is
          open, from Base UI&rsquo;s <Code>data-popup-open</Code>.
        </P>
        <Demo>
          <Popover.Root>
            <Popover.Trigger render={<Card render={<button type="button" />} />}>
              <Person />
            </Popover.Trigger>
            <Popover.Content width="240px" size="1">
              <Text render={<p />} size="2">
                Teodros leads the platform team and reviews every change to the design system.
              </Text>
            </Popover.Content>
          </Popover.Root>
        </Demo>
        <CodeBlock>{`
<Popover.Root>
  <Popover.Trigger render={<Card render={<button type="button" />} />}>
    …
  </Popover.Trigger>
  <Popover.Content>…</Popover.Content>
</Popover.Root>
`}</CodeBlock>
      </Section>
    </DocsPage>
  );
}
