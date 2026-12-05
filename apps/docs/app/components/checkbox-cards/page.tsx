import type { Metadata } from 'next';
import {
  Box,
  CheckboxCards,
  checkboxCardsSizes,
  checkboxCardsVariants,
  Code,
  Flex,
  Grid,
  Text,
} from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Checkbox Cards' };

const toc = [
  { id: 'size', title: 'Size' },
  { id: 'variant', title: 'Variant' },
  { id: 'colour', title: 'Colour' },
  { id: 'high-contrast', title: 'High contrast' },
  { id: 'columns-and-gap', title: 'Columns and gap' },
  { id: 'disabled', title: 'Disabled' },
] as const;

const colors = ['indigo', 'cyan', 'orange', 'crimson'] as const;

function Product({ name, detail }: { name: string; detail: string }) {
  return (
    <Flex render={<span />} direction="column" width="100%">
      <Text weight="bold">{name}</Text>
      <Text>{detail}</Text>
    </Flex>
  );
}

export default function CheckboxCardsPage() {
  return (
    <DocsPage
      title="Checkbox Cards"
      description="A set of checkboxes presented as cards, for options that need more than a line of text."
      toc={toc}
    >
      <Demo layout="stretch">
        <CheckboxCards.Root
          defaultValue={['keyboard']}
          columns={{ initial: '1', sm: '3' }}
          aria-label="Accessories"
        >
          <CheckboxCards.Item value="keyboard">
            <Product name="Keyboard" detail="US layout" />
          </CheckboxCards.Item>
          <CheckboxCards.Item value="mouse">
            <Product name="Mouse" detail="Wireless" />
          </CheckboxCards.Item>
          <CheckboxCards.Item value="trackpad">
            <Product name="Trackpad" detail="Large" />
          </CheckboxCards.Item>
        </CheckboxCards.Root>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { CheckboxCards } from '@vladimirmysko/stomme';

<CheckboxCards.Root>
  <CheckboxCards.Item />
</CheckboxCards.Root>
`}</CodeBlock>
      <P>
        Built on Base UI&rsquo;s CheckboxGroup, laid out as a Grid. The root&rsquo;s{' '}
        <Code>value</Code> (or <Code>defaultValue</Code>) lists the <Code>value</Code>s of the
        ticked cards; with a <Code>name</Code>, each ticked card submits its value under it. Each
        card is a <Code>label</Code> with its children and a checkbox at the end, so a press
        anywhere on it ticks it. <Code>ref</Code>, <Code>render</Code> and the checkbox props go to
        the checkbox; <Code>className</Code>, <Code>style</Code> and the margins go to the card.
      </P>

      <Section {...toc[0]}>
        <P>
          With one line of text, a card is 40px, 48px or 64px tall. <Code>size</Code> is responsive.
        </P>
        <Demo layout="stretch">
          <Flex direction="column" gap="3">
            {checkboxCardsSizes.map((size) => (
              <Box key={size} maxWidth="400px">
                <CheckboxCards.Root
                  size={size}
                  defaultValue={['1']}
                  columns="2"
                  aria-label={`Size ${size}`}
                >
                  <CheckboxCards.Item value="1">Size {size}</CheckboxCards.Item>
                  <CheckboxCards.Item value="2">Size {size}</CheckboxCards.Item>
                </CheckboxCards.Root>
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
            {checkboxCardsVariants.map((variant) => (
              <Box key={variant} maxWidth="400px">
                <CheckboxCards.Root
                  variant={variant}
                  defaultValue={['1']}
                  columns="2"
                  aria-label={variant}
                >
                  <CheckboxCards.Item value="1">
                    <Product name="Keyboard" detail={variant} />
                  </CheckboxCards.Item>
                  <CheckboxCards.Item value="2">
                    <Product name="Mouse" detail={variant} />
                  </CheckboxCards.Item>
                </CheckboxCards.Root>
              </Box>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>The colour is the checkboxes&rsquo;; the cards stay gray.</P>
        <Demo layout="stretch">
          <Grid columns={{ initial: '2', sm: '4' }} gap="4">
            {colors.map((color) => (
              <CheckboxCards.Root
                key={color}
                color={color}
                columns="1"
                defaultValue={['1']}
                aria-label={color}
              >
                <CheckboxCards.Item value="1">{color}</CheckboxCards.Item>
              </CheckboxCards.Root>
            ))}
          </Grid>
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <Demo layout="stretch">
          <Grid columns={{ initial: '2', sm: '4' }} gap="4">
            {[false, true].map((highContrast) =>
              colors.map((color) => (
                <CheckboxCards.Root
                  key={`${color}-${String(highContrast)}`}
                  color={color}
                  highContrast={highContrast}
                  columns="1"
                  defaultValue={['1']}
                  aria-label={color}
                >
                  <CheckboxCards.Item value="1">
                    <Product name={color} detail={highContrast ? 'High contrast' : 'Default'} />
                  </CheckboxCards.Item>
                </CheckboxCards.Root>
              )),
            )}
          </Grid>
        </Demo>
      </Section>

      <Section {...toc[4]}>
        <P>
          <Code>columns</Code> takes a track count or any <Code>grid-template-columns</Code>;{' '}
          <Code>gap</Code> a space step or any length. Both are responsive. By default the cards are
          at least 200px wide and <Code>4</Code> (16px) apart.
        </P>
        <CodeBlock>{`
<CheckboxCards.Root columns={{ initial: '1', sm: '3' }} gap="3">
  …
</CheckboxCards.Root>
`}</CodeBlock>
      </Section>

      <Section {...toc[5]}>
        <Demo layout="stretch">
          <Box maxWidth="400px">
            <CheckboxCards.Root defaultValue={['1']} columns="2" aria-label="Disabled">
              <CheckboxCards.Item value="1">Enabled</CheckboxCards.Item>
              <CheckboxCards.Item value="2" disabled>
                Disabled
              </CheckboxCards.Item>
            </CheckboxCards.Root>
          </Box>
        </Demo>
      </Section>
    </DocsPage>
  );
}
