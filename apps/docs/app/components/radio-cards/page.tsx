import type { Metadata } from 'next';
import {
  Box,
  Code,
  Flex,
  Grid,
  RadioCards,
  radioCardsSizes,
  radioCardsVariants,
  Text,
} from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Radio Cards' };

const toc = [
  { id: 'size', title: 'Size' },
  { id: 'variant', title: 'Variant' },
  { id: 'colour', title: 'Colour' },
  { id: 'high-contrast', title: 'High contrast' },
  { id: 'columns-and-gap', title: 'Columns and gap' },
  { id: 'disabled', title: 'Disabled' },
] as const;

const colors = ['indigo', 'cyan', 'orange', 'crimson'] as const;

function Spec({ name, detail }: { name: string; detail: string }) {
  return (
    <Flex render={<span />} direction="column" width="100%">
      <Text weight="bold">{name}</Text>
      <Text>{detail}</Text>
    </Flex>
  );
}

export default function RadioCardsPage() {
  return (
    <DocsPage
      title="Radio Cards"
      description="A set of cards of which one at most is checked, for options that need more than a line of text."
      toc={toc}
    >
      <Demo layout="stretch">
        <RadioCards.Root
          defaultValue="1"
          columns={{ initial: '1', sm: '3' }}
          aria-label="Processor"
        >
          <RadioCards.Item value="1">
            <Spec name="8-core CPU" detail="32 GB RAM" />
          </RadioCards.Item>
          <RadioCards.Item value="2">
            <Spec name="6-core CPU" detail="24 GB RAM" />
          </RadioCards.Item>
          <RadioCards.Item value="3">
            <Spec name="4-core CPU" detail="16 GB RAM" />
          </RadioCards.Item>
        </RadioCards.Root>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { RadioCards } from '@vladimirmysko/stomme';

<RadioCards.Root>
  <RadioCards.Item />
</RadioCards.Root>
`}</CodeBlock>
      <P>
        Built on Base UI&rsquo;s RadioGroup, laid out as a Grid. The root&rsquo;s <Code>value</Code>{' '}
        (or <Code>defaultValue</Code>) is the checked card&rsquo;s <Code>value</Code>; with a{' '}
        <Code>name</Code>, a form submits it. The root is one tab stop, with arrow keys between the
        cards. Each card is the radio itself, a <Code>span</Code> with{' '}
        <Code>role=&quot;radio&quot;</Code> holding its children and outlined while checked; every
        prop goes to it.
      </P>

      <Section {...toc[0]}>
        <P>
          With one line of text, a card is 40px, 48px or 64px tall. <Code>size</Code> is responsive.
        </P>
        <Demo layout="stretch">
          <Flex direction="column" gap="3">
            {radioCardsSizes.map((size) => (
              <Box key={size} maxWidth="400px">
                <RadioCards.Root
                  size={size}
                  defaultValue="1"
                  columns="2"
                  aria-label={`Size ${size}`}
                >
                  <RadioCards.Item value="1">Size {size}</RadioCards.Item>
                  <RadioCards.Item value="2">Size {size}</RadioCards.Item>
                </RadioCards.Root>
              </Box>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>surface</Code> (the default) or <Code>classic</Code>, which lifts the cards with a
          shadow.
        </P>
        <Demo layout="stretch">
          <Flex direction="column" gap="3">
            {radioCardsVariants.map((variant) => (
              <Box key={variant} maxWidth="400px">
                <RadioCards.Root
                  variant={variant}
                  defaultValue="1"
                  columns="2"
                  aria-label={variant}
                >
                  <RadioCards.Item value="1">
                    <Spec name="8-core CPU" detail={variant} />
                  </RadioCards.Item>
                  <RadioCards.Item value="2">
                    <Spec name="6-core CPU" detail={variant} />
                  </RadioCards.Item>
                </RadioCards.Root>
              </Box>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>The colour is the checked card&rsquo;s outline; the cards stay gray.</P>
        <Demo layout="stretch">
          <Grid columns={{ initial: '2', sm: '4' }} gap="4">
            {colors.map((color) => (
              <RadioCards.Root
                key={color}
                color={color}
                columns="1"
                defaultValue="1"
                aria-label={color}
              >
                <RadioCards.Item value="1">{color}</RadioCards.Item>
              </RadioCards.Root>
            ))}
          </Grid>
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <Demo layout="stretch">
          <Grid columns={{ initial: '2', sm: '4' }} gap="4">
            {[false, true].map((highContrast) =>
              colors.map((color) => (
                <RadioCards.Root
                  key={`${color}-${String(highContrast)}`}
                  color={color}
                  highContrast={highContrast}
                  columns="1"
                  defaultValue="1"
                  aria-label={color}
                >
                  <RadioCards.Item value="1">
                    <Spec name={color} detail={highContrast ? 'High contrast' : 'Default'} />
                  </RadioCards.Item>
                </RadioCards.Root>
              )),
            )}
          </Grid>
        </Demo>
      </Section>

      <Section {...toc[4]}>
        <P>
          <Code>columns</Code> takes a track count or any <Code>grid-template-columns</Code>;{' '}
          <Code>gap</Code> a space step or any length. Both are responsive. By default the cards are
          at least 160px wide and <Code>4</Code> (16px) apart.
        </P>
        <CodeBlock>{`
<RadioCards.Root columns={{ initial: '1', sm: '3' }} gap="3">
  …
</RadioCards.Root>
`}</CodeBlock>
      </Section>

      <Section {...toc[5]}>
        <Demo layout="stretch">
          <Box maxWidth="400px">
            <RadioCards.Root defaultValue="1" columns="2" aria-label="Disabled">
              <RadioCards.Item value="1">Enabled</RadioCards.Item>
              <RadioCards.Item value="2" disabled>
                Disabled
              </RadioCards.Item>
            </RadioCards.Root>
          </Box>
        </Demo>
      </Section>
    </DocsPage>
  );
}
