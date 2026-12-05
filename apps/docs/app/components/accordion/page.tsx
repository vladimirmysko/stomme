import type { Metadata } from 'next';
import {
  Accordion,
  accordionSizes,
  accordionVariants,
  Code,
  Flex,
  Text,
  themeRadii,
} from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Accordion' };

const toc = [
  { id: 'size', title: 'Size' },
  { id: 'variant', title: 'Variant' },
  { id: 'radius', title: 'Radius' },
  { id: 'trim', title: 'Trim' },
  { id: 'multiple', title: 'Multiple' },
  { id: 'controlled', title: 'Controlled' },
  { id: 'find-in-page', title: 'Find in page' },
  { id: 'disabled', title: 'Disabled' },
] as const;

const questions = [
  {
    value: 'shipping',
    question: 'How long does shipping take?',
    answer: 'Orders leave the warehouse within a day and arrive in two to five working days.',
  },
  {
    value: 'returns',
    question: 'Can I return an order?',
    answer: 'Yes, within thirty days of delivery, in its original packaging.',
  },
  {
    value: 'support',
    question: 'How do I reach support?',
    answer: 'Write to us from your account page; we answer within one working day.',
  },
];

function Faq(props: Accordion.RootProps & { disabledItem?: string }) {
  const { disabledItem, ...rest } = props;
  return (
    <Accordion.Root style={{ width: '100%', maxWidth: 480 }} {...rest}>
      {questions.map(({ value, question, answer }) => (
        <Accordion.Item key={value} value={value} disabled={value === disabledItem}>
          <Accordion.Header>
            <Accordion.Trigger>{question}</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content>
            <Text color="gray">{answer}</Text>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}

export default function AccordionPage() {
  return (
    <DocsPage
      title="Accordion"
      description="A stack of headings that each open a section of content below them."
      toc={toc}
    >
      <Demo>
        <Faq defaultValue={['shipping']} />
      </Demo>
      <CodeBlock title="Anatomy">{`
import { Accordion } from '@vladimirmysko/stomme';

<Accordion.Root>
  <Accordion.Item>
    <Accordion.Header>
      <Accordion.Trigger />
    </Accordion.Header>
    <Accordion.Content />
  </Accordion.Item>
</Accordion.Root>
`}</CodeBlock>
      <P>
        Built on Base UI&rsquo;s Accordion; Radix Themes has none, so its rows follow Table&rsquo;s.
        Each trigger is a <Code>button</Code> in an <Code>h3</Code>, with a chevron that turns while
        its item is open; give the header another level with <Code>render</Code>, as in{' '}
        <Code>{'<Accordion.Header render={<h2 />}>'}</Code>. The root&rsquo;s <Code>value</Code> (or{' '}
        <Code>defaultValue</Code>) is an array of the open items&rsquo; <Code>value</Code>s. Each
        trigger is a tab stop; Space or Enter opens and closes it. Content opens to its height and
        closes to none, and is unmounted while closed unless <Code>keepMounted</Code> or{' '}
        <Code>hiddenUntilFound</Code> is set.
      </P>

      <Section {...toc[0]}>
        <P>
          Type size and padding, as for a Table of the same size. <Code>size</Code> is responsive;{' '}
          <Code>2</Code> by default.
        </P>
        <Demo>
          <Flex direction="column" gap="6" width="100%" align="center">
            {accordionSizes.map((size) => (
              <Faq key={size} size={size} />
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>ghost</Code> (the default) rules the items apart; <Code>surface</Code> puts them in
          a framed panel.
        </P>
        <Demo>
          <Flex direction="column" gap="6" width="100%" align="center">
            {accordionVariants.map((variant) => (
              <Faq key={variant} variant={variant} />
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>Overrides the Theme&rsquo;s radius for the surface variant&rsquo;s frame.</P>
        <Demo>
          <Flex direction="column" gap="6" width="100%" align="center">
            {themeRadii.map((radius) => (
              <Faq key={radius} variant="surface" radius={radius} />
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <P>
          <Code>trim</Code> on the root drops the inline padding at the start (<Code>start</Code>),
          the end (<Code>end</Code>) or <Code>both</Code> sides of the triggers and content, so a
          ghost accordion&rsquo;s labels and chevrons line up with the text around it, as a
          Table&rsquo;s columns do. It can be responsive, and <Code>normal</Code> brings the padding
          back at a breakpoint. A trimmed trigger&rsquo;s focus ring goes just outside it, clear of
          the text.
        </P>
        <CodeBlock>{`<Accordion.Root trim="both">…</Accordion.Root>`}</CodeBlock>
        <Demo layout="stretch">
          <Flex direction="column" gap="3">
            <Text render={<p />} size="2" color="gray">
              The questions and their chevrons line up with this paragraph.
            </Text>
            <Faq trim="both" style={{ width: '100%' }} />
          </Flex>
        </Demo>
        <P>
          For an edge padding other than zero, set <Code>--accordion-padding-start</Code> or{' '}
          <Code>--accordion-padding-end</Code> on the root from your CSS.
        </P>
      </Section>

      <Section {...toc[4]}>
        <P>
          One item is open at a time, and opening another closes it. With <Code>multiple</Code>,
          each item opens and closes on its own.
        </P>
        <Demo>
          <Faq multiple defaultValue={['shipping', 'returns']} />
        </Demo>
      </Section>

      <Section {...toc[5]}>
        <P>
          With <Code>value</Code>, the root shows what you pass and calls <Code>onValueChange</Code>{' '}
          with the open items&rsquo; values. An item without a <Code>value</Code> gets its own, so
          give each one a value to control it.
        </P>
        <CodeBlock>{`
const [open, setOpen] = React.useState<string[]>(['shipping']);

<Accordion.Root value={open} onValueChange={setOpen}>
  <Accordion.Item value="shipping">…</Accordion.Item>
  <Accordion.Item value="returns">…</Accordion.Item>
</Accordion.Root>
`}</CodeBlock>
      </Section>

      <Section {...toc[6]}>
        <P>
          <Code>hiddenUntilFound</Code> keeps closed content in the page with{' '}
          <Code>hidden=&quot;until-found&quot;</Code>, so the browser&rsquo;s find in page searches
          it and opens the item it is found in. Set it on the root or on one Content. Browsers
          without <Code>until-found</Code> keep the content hidden until its item opens.
        </P>
        <Demo>
          <Faq hiddenUntilFound />
        </Demo>
      </Section>

      <Section {...toc[7]}>
        <P>
          <Code>disabled</Code> on the root disables every item; on an item, that item alone.
        </P>
        <Demo>
          <Faq disabledItem="returns" />
        </Demo>
      </Section>
    </DocsPage>
  );
}
