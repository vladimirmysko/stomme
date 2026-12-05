import type { Metadata } from 'next';
import {
  Avatar,
  Box,
  Button,
  Checkbox,
  Code,
  Field,
  Flex,
  Popover,
  popoverSizes,
  Strong,
  Text,
} from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Popover' };

const toc = [
  { id: 'usage-guidelines', title: 'Usage guidelines' },
  { id: 'size', title: 'Size' },
  { id: 'placement', title: 'Placement' },
  { id: 'modal', title: 'Modal' },
] as const;

/** The photo radix-ui.com uses in its Avatar examples. */
const photo =
  'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?&w=256&h=256&q=70&crop=focalpoint&fp-x=0.5&fp-y=0.3&fp-z=1&fit=crop';

const sizeWidths = { '1': '240px', '2': '280px', '3': '320px', '4': '360px' } as const;

function CommentForm() {
  return (
    <Flex gap="3">
      <Avatar size="2" radius="full" src={photo} alt="" fallback="M" />
      <Box flexGrow="1">
        <Field.Root>
          <Field.Label>Comment</Field.Label>
          <Field.Control placeholder="Write a comment…" />
        </Field.Root>
        <Flex gap="3" mt="3" justify="between">
          <Text render={<label />} size="2">
            <Flex render={<span />} align="center" gap="2">
              <Checkbox />
              Send to group
            </Flex>
          </Text>
          <Popover.Close render={<Button size="1" />}>Comment</Popover.Close>
        </Flex>
      </Box>
    </Flex>
  );
}

export default function PopoverPage() {
  return (
    <DocsPage
      title="Popover"
      description="Floating content next to the button that opens it, for a short task or more detail. Base UI's Popover, with Radix Themes' look."
      toc={toc}
    >
      <Demo>
        <Popover.Root>
          <Popover.Trigger render={<Button variant="soft" />}>Comment</Popover.Trigger>
          <Popover.Content width="360px">
            <CommentForm />
          </Popover.Content>
        </Popover.Root>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { Button, Popover } from '@vladimirmysko/stomme';

<Popover.Root>
  <Popover.Trigger render={<Button />} />
  <Popover.Content>
    <Popover.Close render={<Button />} />
  </Popover.Content>
</Popover.Root>
`}</CodeBlock>

      <Section {...toc[0]}>
        <P>
          <Strong>Style the trigger with </Strong>
          <Code>render</Code>: <Code>Popover.Trigger</Code> and <Code>Popover.Close</Code> render a
          plain <Code>button</Code> without it, so pass <Code>render={'{<Button />}'}</Code>.
        </P>
        <P>
          <Strong>Keep it short.</Strong> A popover closes on <Code>Esc</Code> and on a press
          outside, so a task that would lose work that way belongs in a Dialog. Focus moves to the
          first field or button in it when it opens, and back to the trigger when it closes.
        </P>
        <P>
          <Strong>Radix&apos;s Anchor</Strong> has no part here: to place the popover against
          another element, pass it to <Code>anchor</Code> on <Code>Popover.Content</Code>.
        </P>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>size</Code> (<Code>&quot;1&quot;</Code> to <Code>&quot;4&quot;</Code>, which can be
          responsive) sets the padding and corner radius. It is <Code>&quot;2&quot;</Code> unless
          set. The popover is at least as wide as its trigger and at most 480px wide unless{' '}
          <Code>maxWidth</Code> says otherwise; <Code>width</Code>, <Code>minWidth</Code> and the
          height props work as on Box. Content that bleeds to the edges can read the padding from{' '}
          <Code>--popover-content-padding</Code>.
        </P>
        <Demo>
          <Flex gap="4" wrap="wrap">
            {popoverSizes.map((size) => (
              <Popover.Root key={size}>
                <Popover.Trigger render={<Button variant="soft" />}>Size {size}</Popover.Trigger>
                <Popover.Content size={size} maxWidth={sizeWidths[size]}>
                  <Text render={<p />} size={size} trim="both">
                    <Strong>Typography</Strong> is the art and technique of arranging type to make
                    written language legible, readable and appealing when displayed.
                  </Text>
                </Popover.Content>
              </Popover.Root>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>
          As in Radix Themes, the popover opens 8px below the trigger, lined up with its start, and
          keeps 10px from the edges of the viewport, flipping to the other side when there is no
          room. <Code>side</Code>, <Code>sideOffset</Code>, <Code>align</Code>,{' '}
          <Code>alignOffset</Code> and <Code>collisionPadding</Code> on <Code>Popover.Content</Code>{' '}
          change that.
        </P>
        <Demo>
          <Flex gap="4" wrap="wrap">
            {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
              <Popover.Root key={side}>
                <Popover.Trigger render={<Button variant="soft" />}>{side}</Popover.Trigger>
                <Popover.Content side={side} align="center" size="1" maxWidth="200px">
                  <Text render={<p />} size="1">
                    Placed on the {side}.
                  </Text>
                </Popover.Content>
              </Popover.Root>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <P>
          A popover leaves the rest of the page usable. <Code>modal</Code> on{' '}
          <Code>Popover.Root</Code> changes that: <Code>{'{true}'}</Code> locks the page&apos;s
          scroll and keeps focus inside, <Code>&quot;trap-focus&quot;</Code> only keeps focus
          inside.
        </P>
        <Demo>
          <Popover.Root modal>
            <Popover.Trigger render={<Button variant="soft" />}>Modal comment</Popover.Trigger>
            <Popover.Content width="360px">
              <CommentForm />
            </Popover.Content>
          </Popover.Root>
        </Demo>
      </Section>
    </DocsPage>
  );
}
