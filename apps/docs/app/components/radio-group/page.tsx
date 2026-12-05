import type { Metadata } from 'next';
import { Code, Field, Flex, RadioGroup, radioSizes, radioVariants } from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Radio Group' };

const toc = [
  { id: 'size', title: 'Size' },
  { id: 'variant', title: 'Variant' },
  { id: 'colour', title: 'Colour' },
  { id: 'high-contrast', title: 'High contrast' },
  { id: 'disabled', title: 'Disabled' },
  { id: 'forms', title: 'Forms' },
] as const;

const colors = ['indigo', 'cyan', 'orange', 'crimson'] as const;

export default function RadioGroupPage() {
  return (
    <DocsPage
      title="Radio Group"
      description="A set of radios of which one at most is checked."
      toc={toc}
    >
      <Demo>
        <RadioGroup.Root defaultValue="1" name="example" aria-label="Density">
          <RadioGroup.Item value="1">Default</RadioGroup.Item>
          <RadioGroup.Item value="2">Comfortable</RadioGroup.Item>
          <RadioGroup.Item value="3">Compact</RadioGroup.Item>
        </RadioGroup.Root>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { RadioGroup } from '@vladimirmysko/stomme';

<RadioGroup.Root>
  <RadioGroup.Item />
</RadioGroup.Root>
`}</CodeBlock>
      <P>
        Built on Base UI&rsquo;s RadioGroup. The root is a <Code>div</Code> with{' '}
        <Code>role=&quot;radiogroup&quot;</Code>, a column of items, and one tab stop: arrow keys
        move between the radios and check them. Name it with <Code>aria-labelledby</Code>,{' '}
        <Code>aria-label</Code> or a <Code>Field.Label</Code>. Its <Code>value</Code> (or{' '}
        <Code>defaultValue</Code>) is the checked item&rsquo;s <Code>value</Code>. Each item is a
        label around a radio; <Code>ref</Code>, <Code>render</Code> and the radio props go to the
        radio, <Code>className</Code>, <Code>style</Code> and the margins to the label. Without
        children, an item is the radio alone, to lay out yourself.
      </P>

      <Section {...toc[0]}>
        <P>
          The root sizes every radio and its label. <Code>size</Code> is responsive.
        </P>
        <Demo>
          <Flex gap="6">
            {radioSizes.map((size) => (
              <RadioGroup.Root key={size} size={size} defaultValue="1" aria-label={`Size ${size}`}>
                <RadioGroup.Item value="1">Default</RadioGroup.Item>
                <RadioGroup.Item value="2">Compact</RadioGroup.Item>
              </RadioGroup.Root>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <Demo>
          <Flex gap="6">
            {radioVariants.map((variant) => (
              <RadioGroup.Root
                key={variant}
                variant={variant}
                defaultValue="1"
                aria-label={variant}
              >
                <RadioGroup.Item value="1">{variant}</RadioGroup.Item>
                <RadioGroup.Item value="2">{variant}</RadioGroup.Item>
              </RadioGroup.Root>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <Demo>
          <Flex gap="2">
            {colors.map((color) => (
              <RadioGroup.Root key={color} color={color} defaultValue="1" aria-label={color}>
                <RadioGroup.Item value="1" aria-label={color} />
              </RadioGroup.Root>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <Demo>
          <Flex direction="column" gap="2">
            {[false, true].map((highContrast) => (
              <Flex key={String(highContrast)} gap="2">
                {colors.map((color) => (
                  <RadioGroup.Root
                    key={color}
                    color={color}
                    highContrast={highContrast}
                    defaultValue="1"
                    aria-label={color}
                  >
                    <RadioGroup.Item value="1" aria-label={color} />
                  </RadioGroup.Root>
                ))}
              </Flex>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[4]}>
        <P>
          <Code>disabled</Code> on the root disables every item; on an item, that one. Arrow keys
          skip disabled items.
        </P>
        <Demo>
          <RadioGroup.Root defaultValue="1" aria-label="Options">
            <RadioGroup.Item value="1">On</RadioGroup.Item>
            <RadioGroup.Item value="2">Off</RadioGroup.Item>
            <RadioGroup.Item value="3" disabled>
              Can&rsquo;t pick this one
            </RadioGroup.Item>
          </RadioGroup.Root>
        </Demo>
      </Section>

      <Section {...toc[5]}>
        <P>
          With a <Code>name</Code>, the root submits the checked item&rsquo;s <Code>value</Code>{' '}
          under it; <Code>required</Code> asks for one before the form is sent. In a{' '}
          <Code>Field.Root</Code>, the field&rsquo;s <Code>name</Code> wins,{' '}
          <Code>Field.Label</Code> names the group, each item keeps its own label, and the radios
          turn red while the field is invalid.
        </P>
        <Demo>
          <Field.Root name="plan">
            <Field.Label>Plan</Field.Label>
            <RadioGroup.Root defaultValue="monthly">
              <RadioGroup.Item value="monthly">Monthly</RadioGroup.Item>
              <RadioGroup.Item value="yearly">Yearly</RadioGroup.Item>
            </RadioGroup.Root>
            <Field.Description>Yearly plans get two months free.</Field.Description>
          </Field.Root>
        </Demo>
        <CodeBlock>{`
<Field.Root name="plan">
  <Field.Label>Plan</Field.Label>
  <RadioGroup.Root defaultValue="monthly">
    <RadioGroup.Item value="monthly">Monthly</RadioGroup.Item>
    <RadioGroup.Item value="yearly">Yearly</RadioGroup.Item>
  </RadioGroup.Root>
  <Field.Description>Yearly plans get two months free.</Field.Description>
</Field.Root>
`}</CodeBlock>
      </Section>
    </DocsPage>
  );
}
