import type { Metadata } from 'next';
import { Checkbox, checkboxSizes, checkboxVariants, Code, Field, Flex, Text } from 'stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Checkbox' };

const toc = [
  { id: 'size', title: 'Size' },
  { id: 'variant', title: 'Variant' },
  { id: 'colour', title: 'Colour' },
  { id: 'high-contrast', title: 'High contrast' },
  { id: 'alignment', title: 'Alignment' },
  { id: 'indeterminate', title: 'Indeterminate' },
  { id: 'disabled', title: 'Disabled' },
  { id: 'forms', title: 'Forms' },
] as const;

const colors = ['indigo', 'cyan', 'orange', 'crimson'] as const;

export default function CheckboxPage() {
  return (
    <DocsPage title="Checkbox" description="A control that ticks an option on or off." toc={toc}>
      <Demo>
        <Text render={<label />} size="2">
          <Flex render={<span />} gap="2">
            <Checkbox defaultChecked />
            Agree to Terms and Conditions
          </Flex>
        </Text>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { Checkbox } from 'stomme';

<Checkbox defaultChecked />
`}</CodeBlock>
      <P>
        Built on ui-sdk&rsquo;s Checkbox. <Code>ref</Code>, <Code>render</Code> and every other prop
        go to the root, a <Code>button</Code> with <Code>role=&quot;checkbox&quot;</Code>; ui-sdk
        renders a hidden <Code>input</Code> beside it, which is submitted with forms.
      </P>

      <Section {...toc[0]}>
        <P>
          Three sizes: 14px, 16px and 20px. <Code>size</Code> is responsive.
        </P>
        <Demo>
          {checkboxSizes.map((size) => (
            <Checkbox key={size} size={size} defaultChecked aria-label={`Size ${size}`} />
          ))}
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>surface</Code> (the default), <Code>classic</Code> or <Code>soft</Code>.
        </P>
        <Demo>
          <Flex direction="column" gap="2">
            {checkboxVariants.map((variant) => (
              <Flex key={variant} gap="2">
                <Checkbox variant={variant} aria-label={`${variant}, unticked`} />
                <Checkbox variant={variant} defaultChecked aria-label={`${variant}, ticked`} />
              </Flex>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <Demo>
          {colors.map((color) => (
            <Checkbox key={color} color={color} defaultChecked aria-label={color} />
          ))}
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <Demo>
          <Flex direction="column" gap="2">
            {(['surface', 'classic', 'soft'] as const).map((variant) => (
              <Flex key={variant} gap="2">
                {colors.map((color) => (
                  <Checkbox
                    key={color}
                    variant={variant}
                    color={color}
                    defaultChecked
                    aria-label={`${variant}, ${color}`}
                  />
                ))}
                {colors.map((color) => (
                  <Checkbox
                    key={color}
                    variant={variant}
                    color={color}
                    highContrast
                    defaultChecked
                    aria-label={`${variant}, ${color}, high contrast`}
                  />
                ))}
              </Flex>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[4]}>
        <P>
          Inside a Text, the checkbox is as tall as a line of it, so it lines up with the first
          line, at every size. Wrap both in a <Code>label</Code> (a Text rendered as one), and a
          press on the text ticks it too.
        </P>
        <Demo>
          <Flex direction="column" gap="3">
            {checkboxSizes.map((size) => (
              <Text key={size} render={<label />} size={size}>
                <Flex render={<span />} gap="2">
                  <Checkbox size={size} defaultChecked />
                  Agree to Terms and Conditions
                </Flex>
              </Text>
            ))}
          </Flex>
        </Demo>
        <CodeBlock>{`
<Text render={<label />} size="2">
  <Flex render={<span />} gap="2">
    <Checkbox defaultChecked />
    Agree to Terms and Conditions
  </Flex>
</Text>
`}</CodeBlock>
      </Section>

      <Section {...toc[5]}>
        <P>
          <Code>checked=&quot;indeterminate&quot;</Code> shows a dash: neither ticked nor unticked,
          for a checkbox that stands for several others when only some are ticked. A{' '}
          <Code>CheckboxGroup.Item</Code> with <Code>parent</Code> sets it for you.
        </P>
        <Demo>
          {checkboxVariants.map((variant) => (
            <Checkbox
              key={variant}
              variant={variant}
              checked="indeterminate"
              aria-label={variant}
            />
          ))}
        </Demo>
      </Section>

      <Section {...toc[6]}>
        <Demo>
          <Flex direction="column" gap="2">
            {checkboxVariants.map((variant) => (
              <Flex key={variant} gap="2">
                <Checkbox variant={variant} disabled aria-label={`${variant}, unticked`} />
                <Checkbox
                  variant={variant}
                  disabled
                  defaultChecked
                  aria-label={`${variant}, ticked`}
                />
              </Flex>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[7]}>
        <P>
          A ticked checkbox submits its <Code>value</Code> (<Code>&quot;on&quot;</Code> without one)
          under its <Code>name</Code>; <Code>uncheckedValue</Code> submits something when it
          isn&rsquo;t ticked. In a <Code>Field.Root</Code>, <Code>Field.Label</Code> names it, and a{' '}
          <Code>required</Code> checkbox that fails validation turns red.
        </P>
        <Demo>
          <Field.Root>
            <Field.Label>
              <Flex render={<span />} gap="2">
                <Checkbox name="newsletter" value="weekly" />
                Send me the weekly newsletter
              </Flex>
            </Field.Label>
          </Field.Root>
        </Demo>
        <CodeBlock>{`
<Field.Root>
  <Field.Label>
    <Flex render={<span />} gap="2">
      <Checkbox name="newsletter" value="weekly" />
      Send me the weekly newsletter
    </Flex>
  </Field.Label>
</Field.Root>
`}</CodeBlock>
      </Section>
    </DocsPage>
  );
}
