import type { Metadata } from 'next';
import {
  Avatar,
  Box,
  Code,
  Flex,
  Heading,
  HoverCard,
  hoverCardSizes,
  Link,
  Strong,
  Text,
} from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Hover Card' };

const toc = [
  { id: 'usage-guidelines', title: 'Usage guidelines' },
  { id: 'size', title: 'Size' },
  { id: 'placement', title: 'Placement' },
  { id: 'delay', title: 'Delay' },
] as const;

/** The photo radix-ui.com uses in its Avatar examples. */
const photo =
  'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?&w=256&h=256&q=70&crop=focalpoint&fp-x=0.5&fp-y=0.3&fp-z=1&fit=crop';

const sizeWidths = { '1': '240px', '2': '280px', '3': '320px' } as const;

function Profile() {
  return (
    <Flex gap="4">
      <Avatar size="3" radius="full" src={photo} alt="" fallback="M" />
      <Box>
        <Heading size="3" render={<h3 />}>
          Mira Chen
        </Heading>
        <Text render={<p />} size="2" color="gray">
          @mira
        </Text>
        <Text render={<p />} size="2" mt="3">
          Designs type systems and the tools that set them.
        </Text>
      </Box>
    </Flex>
  );
}

export default function HoverCardPage() {
  return (
    <DocsPage
      title="Hover Card"
      description="A preview of what is behind a link, for sighted users who hover over or focus it. Base UI's Preview Card, with Radix Themes' look."
      toc={toc}
    >
      <Demo>
        <Text>
          Follow{' '}
          <HoverCard.Root>
            <HoverCard.Trigger render={<Link href="#" />}>@mira</HoverCard.Trigger>
            <HoverCard.Content maxWidth="300px">
              <Profile />
            </HoverCard.Content>
          </HoverCard.Root>{' '}
          for updates.
        </Text>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { HoverCard, Link } from '@vladimirmysko/stomme';

<HoverCard.Root>
  <HoverCard.Trigger render={<Link href="/people/mira" />} />
  <HoverCard.Content />
</HoverCard.Root>
`}</CodeBlock>

      <Section {...toc[0]}>
        <P>
          <Strong>Put nothing in the card that people need</Strong>: it only opens for a pointer or
          keyboard focus, never on touch, and screen readers don&apos;t announce it. The link itself
          should lead to the same content.
        </P>
        <P>
          <Strong>Keep it to a preview.</Strong> Buttons and fields in the card are hard to reach;
          for those, use a Popover or a Dialog.
        </P>
        <P>
          <Strong>Style the trigger with </Strong>
          <Code>render</Code>: <Code>HoverCard.Trigger</Code> renders a plain <Code>a</Code> without
          it, so pass <Code>render={'{<Link href="…" />}'}</Code>.
        </P>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>size</Code> (<Code>&quot;1&quot;</Code> to <Code>&quot;3&quot;</Code>, which can be
          responsive) sets the padding and corner radius. It is <Code>&quot;2&quot;</Code> unless
          set. The card is at most 480px wide unless <Code>maxWidth</Code> says otherwise;{' '}
          <Code>width</Code>, <Code>minWidth</Code> and the height props work as on Box. Content
          that bleeds to the card&apos;s edges can read the padding from{' '}
          <Code>--hover-card-content-padding</Code>.
        </P>
        <Demo>
          <Flex gap="4">
            {hoverCardSizes.map((size) => (
              <HoverCard.Root key={size}>
                <HoverCard.Trigger render={<Link href="#" />}>Size {size}</HoverCard.Trigger>
                <HoverCard.Content size={size} maxWidth={sizeWidths[size]}>
                  <Text render={<p />} size={size} trim="both">
                    <Strong>Typography</Strong> is the art and technique of arranging type to make
                    written language legible, readable and appealing when displayed.
                  </Text>
                </HoverCard.Content>
              </HoverCard.Root>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>
          As in Radix Themes, the card opens 8px below the trigger, lined up with its start, and
          keeps 10px from the edges of the viewport, flipping to the other side when there is no
          room. <Code>side</Code>, <Code>sideOffset</Code>, <Code>align</Code>,{' '}
          <Code>alignOffset</Code> and <Code>collisionPadding</Code> on{' '}
          <Code>HoverCard.Content</Code> change that.
        </P>
        <Demo>
          <Flex gap="4">
            {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
              <HoverCard.Root key={side}>
                <HoverCard.Trigger render={<Link href="#" />}>{side}</HoverCard.Trigger>
                <HoverCard.Content side={side} align="center" size="1" maxWidth="200px">
                  <Text render={<p />} size="1">
                    Placed on the {side}.
                  </Text>
                </HoverCard.Content>
              </HoverCard.Root>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <P>
          The card opens 200ms after the pointer reaches the trigger and closes 150ms after it
          leaves, Radix Themes&apos; timings. <Code>delay</Code> and <Code>closeDelay</Code> on{' '}
          <Code>HoverCard.Trigger</Code> change them.
        </P>
        <Demo>
          <HoverCard.Root>
            <HoverCard.Trigger render={<Link href="#" />} delay={0} closeDelay={0}>
              Opens at once
            </HoverCard.Trigger>
            <HoverCard.Content maxWidth="300px">
              <Profile />
            </HoverCard.Content>
          </HoverCard.Root>
          <HoverCard.Root>
            <HoverCard.Trigger render={<Link href="#" />} delay={800}>
              Waits 800ms
            </HoverCard.Trigger>
            <HoverCard.Content maxWidth="300px">
              <Profile />
            </HoverCard.Content>
          </HoverCard.Root>
        </Demo>
      </Section>
    </DocsPage>
  );
}
