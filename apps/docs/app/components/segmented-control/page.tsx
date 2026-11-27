import type { Metadata } from 'next';
import {
  Code,
  Flex,
  SegmentedControl,
  segmentedControlSizes,
  segmentedControlVariants,
  themeRadii,
} from 'stomme';
import { GearIcon, MoonIcon, SunIcon } from 'stomme/icons';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Segmented Control' };

const toc = [
  { id: 'size', title: 'Size' },
  { id: 'variant', title: 'Variant' },
  { id: 'radius', title: 'Radius' },
  { id: 'icons', title: 'Icons' },
  { id: 'controlled', title: 'Controlled' },
  { id: 'disabled', title: 'Disabled' },
] as const;

function Mailbox(props: SegmentedControl.RootProps) {
  return (
    <SegmentedControl.Root defaultValue="inbox" aria-label="Mailbox" {...props}>
      <SegmentedControl.Item value="inbox">Inbox</SegmentedControl.Item>
      <SegmentedControl.Item value="drafts">Drafts</SegmentedControl.Item>
      <SegmentedControl.Item value="sent">Sent</SegmentedControl.Item>
    </SegmentedControl.Root>
  );
}

export default function SegmentedControlPage() {
  return (
    <DocsPage
      title="Segmented Control"
      description="A row of mutually exclusive segments, one of them selected, for switching between views or modes."
      toc={toc}
    >
      <Demo>
        <Mailbox />
      </Demo>
      <CodeBlock title="Anatomy">{`
import { SegmentedControl } from 'stomme';

<SegmentedControl.Root>
  <SegmentedControl.Item />
</SegmentedControl.Root>
`}</CodeBlock>
      <P>
        Built on ui-sdk&rsquo;s SegmentedControl, a radio group. The root&rsquo;s <Code>value</Code>{' '}
        (or <Code>defaultValue</Code>) is the selected item&rsquo;s <Code>value</Code>; pressing the
        selected item again keeps it selected, so <Code>onValueChange</Code> is only called with a
        new value. The root is one tab stop, which lands on the selected item, with arrow keys that
        select as they move between the items. With a <Code>name</Code>, a form submits the value.
        Each item is a <Code>button</Code> with <Code>role=&quot;radio&quot;</Code>. Give the root
        an <Code>aria-label</Code> or <Code>aria-labelledby</Code>. A control holds up to ten items,
        equally wide.
      </P>

      <Section {...toc[0]}>
        <P>
          24px, 32px or 40px tall. <Code>size</Code> is responsive.
        </P>
        <Demo>
          <Flex direction="column" align="start" gap="3">
            {segmentedControlSizes.map((size) => (
              <Mailbox key={size} size={size} aria-label={`Size ${size}`} />
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>surface</Code> (the default) outlines the selected item; <Code>classic</Code> lifts
          it with a shadow.
        </P>
        <Demo>
          <Flex direction="column" align="start" gap="3">
            {segmentedControlVariants.map((variant) => (
              <Mailbox key={variant} variant={variant} aria-label={variant} />
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>Overrides the Theme&rsquo;s radius for this control only.</P>
        <Demo>
          <Flex direction="column" align="start" gap="3">
            {themeRadii.map((radius) => (
              <Mailbox key={radius} radius={radius} aria-label={radius} />
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <P>
          An item&rsquo;s children are its label: text, an icon, or both. An item with only an icon
          needs an <Code>aria-label</Code>.
        </P>
        <Demo>
          <Flex direction="column" align="start" gap="3">
            <SegmentedControl.Root defaultValue="light" aria-label="Appearance">
              <SegmentedControl.Item value="light" aria-label="Light">
                <SunIcon />
              </SegmentedControl.Item>
              <SegmentedControl.Item value="dark" aria-label="Dark">
                <MoonIcon />
              </SegmentedControl.Item>
              <SegmentedControl.Item value="system" aria-label="System">
                <GearIcon />
              </SegmentedControl.Item>
            </SegmentedControl.Root>
            <SegmentedControl.Root defaultValue="light" aria-label="Appearance, labelled">
              <SegmentedControl.Item value="light">
                <SunIcon /> Light
              </SegmentedControl.Item>
              <SegmentedControl.Item value="dark">
                <MoonIcon /> Dark
              </SegmentedControl.Item>
              <SegmentedControl.Item value="system">
                <GearIcon /> System
              </SegmentedControl.Item>
            </SegmentedControl.Root>
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[4]}>
        <P>
          With <Code>value</Code>, the root shows what you pass and calls <Code>onValueChange</Code>{' '}
          with the item pressed. The root is generic over the value, so a union of strings types
          both.
        </P>
        <CodeBlock>{`
const [view, setView] = React.useState<'day' | 'week' | 'month'>('week');

<SegmentedControl.Root value={view} onValueChange={setView} aria-label="View">
  <SegmentedControl.Item value="day">Day</SegmentedControl.Item>
  <SegmentedControl.Item value="week">Week</SegmentedControl.Item>
  <SegmentedControl.Item value="month">Month</SegmentedControl.Item>
</SegmentedControl.Root>
`}</CodeBlock>
      </Section>

      <Section {...toc[5]}>
        <P>The whole control is disabled from the root, as in Radix Themes.</P>
        <Demo>
          <Mailbox disabled aria-label="Disabled" />
        </Demo>
      </Section>
    </DocsPage>
  );
}
