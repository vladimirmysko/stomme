import type { Metadata } from 'next';
import {
  CheckboxGroup,
  checkboxSizes,
  checkboxVariants,
  Code,
  Field,
  Flex,
} from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Checkbox Group' };

const toc = [
  { id: 'size', title: 'Size' },
  { id: 'variant', title: 'Variant' },
  { id: 'colour', title: 'Colour' },
  { id: 'high-contrast', title: 'High contrast' },
  { id: 'disabled', title: 'Disabled' },
  { id: 'parent-checkbox', title: 'Parent checkbox' },
  { id: 'forms', title: 'Forms' },
] as const;

const colors = ['indigo', 'cyan', 'orange', 'crimson'] as const;

export default function CheckboxGroupPage() {
  return (
    <DocsPage
      title="Checkbox Group"
      description="A set of checkboxes that share one value: the options that are ticked."
      toc={toc}
    >
      <Demo>
        <CheckboxGroup.Root defaultValue={['1']} name="example" aria-label="Fruit">
          <CheckboxGroup.Item value="1">Fun</CheckboxGroup.Item>
          <CheckboxGroup.Item value="2">Serious</CheckboxGroup.Item>
          <CheckboxGroup.Item value="3">Smart</CheckboxGroup.Item>
        </CheckboxGroup.Root>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { CheckboxGroup } from '@vladimirmysko/stomme';

<CheckboxGroup.Root>
  <CheckboxGroup.Item />
</CheckboxGroup.Root>
`}</CodeBlock>
      <P>
        Built on Base UI&rsquo;s CheckboxGroup. The root is a <Code>div</Code> with{' '}
        <Code>role=&quot;group&quot;</Code>, a column of items; name it with{' '}
        <Code>aria-labelledby</Code>, <Code>aria-label</Code> or a <Code>Field.Label</Code>. Its{' '}
        <Code>value</Code> (or <Code>defaultValue</Code>) lists the <Code>value</Code>s of the
        ticked items. Each item is a label around a Checkbox; <Code>ref</Code>, <Code>render</Code>{' '}
        and the checkbox props go to the checkbox. Without children, an item is the checkbox alone,
        to lay out yourself.
      </P>

      <Section {...toc[0]}>
        <P>
          The root sizes every checkbox and its label. <Code>size</Code> is responsive.
        </P>
        <Demo>
          <Flex gap="6">
            {checkboxSizes.map((size) => (
              <CheckboxGroup.Root
                key={size}
                size={size}
                defaultValue={['1']}
                aria-label={`Size ${size}`}
              >
                <CheckboxGroup.Item value="1">Agree</CheckboxGroup.Item>
                <CheckboxGroup.Item value="2">Disagree</CheckboxGroup.Item>
              </CheckboxGroup.Root>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <Demo>
          <Flex gap="6">
            {checkboxVariants.map((variant) => (
              <CheckboxGroup.Root
                key={variant}
                variant={variant}
                defaultValue={['1']}
                aria-label={variant}
              >
                <CheckboxGroup.Item value="1">{variant}</CheckboxGroup.Item>
                <CheckboxGroup.Item value="2">{variant}</CheckboxGroup.Item>
              </CheckboxGroup.Root>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <Demo>
          <Flex gap="2">
            {colors.map((color) => (
              <CheckboxGroup.Root key={color} color={color} defaultValue={['1']} aria-label={color}>
                <CheckboxGroup.Item value="1" aria-label={color} />
              </CheckboxGroup.Root>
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
                  <CheckboxGroup.Root
                    key={color}
                    color={color}
                    highContrast={highContrast}
                    defaultValue={['1']}
                    aria-label={color}
                  >
                    <CheckboxGroup.Item value="1" aria-label={color} />
                  </CheckboxGroup.Root>
                ))}
              </Flex>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[4]}>
        <P>
          <Code>disabled</Code> on the root disables every item; on an item, that one.
        </P>
        <Demo>
          <CheckboxGroup.Root defaultValue={['2']} aria-label="Options">
            <CheckboxGroup.Item value="1">Off</CheckboxGroup.Item>
            <CheckboxGroup.Item value="2" disabled>
              On, can&rsquo;t change
            </CheckboxGroup.Item>
            <CheckboxGroup.Item value="3" disabled>
              Off, can&rsquo;t change
            </CheckboxGroup.Item>
          </CheckboxGroup.Root>
        </Demo>
      </Section>

      <Section {...toc[5]}>
        <P>
          An item with <Code>parent</Code> ticks or unticks the others at once, and shows a dash
          while only some are ticked. The root needs every other item&rsquo;s value in{' '}
          <Code>allValues</Code>.
        </P>
        <Demo>
          <CheckboxGroup.Root
            allValues={['fuji', 'gala', 'granny-smith']}
            defaultValue={['gala']}
            aria-label="Apples"
          >
            <CheckboxGroup.Item parent>Apples</CheckboxGroup.Item>
            <Flex direction="column" gap="1" pl="5">
              <CheckboxGroup.Item value="fuji">Fuji</CheckboxGroup.Item>
              <CheckboxGroup.Item value="gala">Gala</CheckboxGroup.Item>
              <CheckboxGroup.Item value="granny-smith">Granny Smith</CheckboxGroup.Item>
            </Flex>
          </CheckboxGroup.Root>
        </Demo>
        <CodeBlock>{`
<CheckboxGroup.Root allValues={['fuji', 'gala', 'granny-smith']} defaultValue={['gala']}>
  <CheckboxGroup.Item parent>Apples</CheckboxGroup.Item>
  <Flex direction="column" gap="1" pl="5">
    <CheckboxGroup.Item value="fuji">Fuji</CheckboxGroup.Item>
    <CheckboxGroup.Item value="gala">Gala</CheckboxGroup.Item>
    <CheckboxGroup.Item value="granny-smith">Granny Smith</CheckboxGroup.Item>
  </Flex>
</CheckboxGroup.Root>
`}</CodeBlock>
      </Section>

      <Section {...toc[6]}>
        <P>
          With a <Code>name</Code>, each ticked item submits its <Code>value</Code> under it, as a
          set of native checkboxes does. In a <Code>Field.Root</Code>, the field&rsquo;s{' '}
          <Code>name</Code> wins, <Code>Field.Label</Code> names the group, and each item keeps its
          own label.
        </P>
        <Demo>
          <Field.Root name="toppings">
            <Field.Label>Toppings</Field.Label>
            <CheckboxGroup.Root defaultValue={['cheese']}>
              <CheckboxGroup.Item value="cheese">Cheese</CheckboxGroup.Item>
              <CheckboxGroup.Item value="olives">Olives</CheckboxGroup.Item>
              <CheckboxGroup.Item value="peppers">Peppers</CheckboxGroup.Item>
            </CheckboxGroup.Root>
            <Field.Description>Pick as many as you like.</Field.Description>
          </Field.Root>
        </Demo>
        <CodeBlock>{`
<Field.Root name="toppings">
  <Field.Label>Toppings</Field.Label>
  <CheckboxGroup.Root defaultValue={['cheese']}>
    <CheckboxGroup.Item value="cheese">Cheese</CheckboxGroup.Item>
    <CheckboxGroup.Item value="olives">Olives</CheckboxGroup.Item>
    <CheckboxGroup.Item value="peppers">Peppers</CheckboxGroup.Item>
  </CheckboxGroup.Root>
  <Field.Description>Pick as many as you like.</Field.Description>
</Field.Root>
`}</CodeBlock>
      </Section>
    </DocsPage>
  );
}
