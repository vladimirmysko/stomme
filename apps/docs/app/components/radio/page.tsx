import type { Metadata } from 'next';
import type * as React from 'react';
import {
  Code,
  Flex,
  Radio,
  RadioGroup,
  radioSizes,
  radioVariants,
  Text,
} from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Radio' };

const toc = [
  { id: 'group', title: 'Group' },
  { id: 'size', title: 'Size' },
  { id: 'variant', title: 'Variant' },
  { id: 'colour', title: 'Colour' },
  { id: 'high-contrast', title: 'High contrast' },
  { id: 'alignment', title: 'Alignment' },
  { id: 'disabled', title: 'Disabled' },
] as const;

const colors = ['indigo', 'cyan', 'orange', 'crimson'] as const;

/** A row of radios, in a group of its own, with the first one checked. */
function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <RadioGroup.Root defaultValue="0" aria-label={label}>
      <Flex gap="2">{children}</Flex>
    </RadioGroup.Root>
  );
}

export default function RadioPage() {
  return (
    <DocsPage
      title="Radio"
      description="A control that picks one option from a set, to lay out yourself."
      toc={toc}
    >
      <Demo>
        <RadioGroup.Root defaultValue="1" name="example" aria-label="Example">
          {['Default', 'Comfortable', 'Compact'].map((label, index) => (
            <Text key={label} render={<label />} size="2">
              <Flex render={<span />} gap="2">
                <Radio value={String(index + 1)} />
                {label}
              </Flex>
            </Text>
          ))}
        </RadioGroup.Root>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { Radio, RadioGroup } from '@vladimirmysko/stomme';

<RadioGroup.Root>
  <Radio value="1" />
</RadioGroup.Root>
`}</CodeBlock>
      <P>
        Built on Base UI&rsquo;s Radio. <Code>ref</Code>, <Code>render</Code> and every other prop
        go to the root, a <Code>span</Code> with <Code>role=&quot;radio&quot;</Code>; Base UI
        renders a hidden <Code>input</Code> beside it, which takes the <Code>id</Code> and is
        submitted with forms. Where a <Code>RadioGroup.Item</Code> comes with its label, a Radio is
        the circle alone, for layouts of your own.
      </P>

      <Section {...toc[0]}>
        <P>
          A radio must be inside a <Code>RadioGroup.Root</Code> (or Base UI&rsquo;s{' '}
          <Code>RadioGroup</Code>), which holds the value: it takes <Code>value</Code>,{' '}
          <Code>defaultValue</Code>, <Code>onValueChange</Code> and <Code>name</Code>, and a radio
          is checked while the group&rsquo;s value is its own <Code>value</Code>. Radix
          Themes&rsquo; radios are native inputs tied together by a shared <Code>name</Code>; here
          the group does it, and makes the set one tab stop with arrow keys between the radios. The
          root&rsquo;s <Code>size</Code>, <Code>variant</Code> and <Code>color</Code> style its{' '}
          <Code>RadioGroup.Item</Code>s, not the Radios in it.
        </P>
      </Section>

      <Section {...toc[1]}>
        <P>
          Three sizes: 14px, 16px and 20px. <Code>size</Code> is responsive.
        </P>
        <Demo>
          <Row label="Sizes">
            {radioSizes.map((size, index) => (
              <Radio key={size} value={String(index)} size={size} aria-label={`Size ${size}`} />
            ))}
          </Row>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>
          <Code>surface</Code> (the default), <Code>classic</Code> or <Code>soft</Code>.
        </P>
        <Demo>
          <Flex direction="column" gap="2">
            {radioVariants.map((variant) => (
              <Row key={variant} label={variant}>
                <Radio value="0" variant={variant} aria-label={`${variant}, checked`} />
                <Radio value="1" variant={variant} aria-label={`${variant}, unchecked`} />
              </Row>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <Demo>
          <Flex gap="2">
            {colors.map((color) => (
              <Row key={color} label={color}>
                <Radio value="0" color={color} aria-label={color} />
              </Row>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[4]}>
        <Demo>
          <Flex direction="column" gap="2">
            {radioVariants.map((variant) => (
              <Flex key={variant} gap="2">
                {[false, true].map((highContrast) =>
                  colors.map((color) => (
                    <Row key={`${color}-${String(highContrast)}`} label={`${variant}, ${color}`}>
                      <Radio
                        value="0"
                        variant={variant}
                        color={color}
                        highContrast={highContrast}
                        aria-label={`${variant}, ${color}${highContrast ? ', high contrast' : ''}`}
                      />
                    </Row>
                  )),
                )}
              </Flex>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[5]}>
        <P>
          Inside a Text, the radio is as tall as a line of it, so it lines up with the first line,
          at every size. Wrap both in a <Code>label</Code> (a Text rendered as one), and a press on
          the text checks it too.
        </P>
        <Demo>
          <Flex direction="column" gap="3">
            {radioSizes.map((size) => (
              <RadioGroup.Root key={size} defaultValue="1" aria-label={`Size ${size}`}>
                <Text render={<label />} size={size}>
                  <Flex render={<span />} gap="2">
                    <Radio value="1" size={size} />
                    Default
                  </Flex>
                </Text>
                <Text render={<label />} size={size}>
                  <Flex render={<span />} gap="2">
                    <Radio value="2" size={size} />
                    Compact
                  </Flex>
                </Text>
              </RadioGroup.Root>
            ))}
          </Flex>
        </Demo>
        <CodeBlock>{`
<RadioGroup.Root defaultValue="1" name="density">
  <Text render={<label />} size="2">
    <Flex render={<span />} gap="2">
      <Radio value="1" />
      Default
    </Flex>
  </Text>
  <Text render={<label />} size="2">
    <Flex render={<span />} gap="2">
      <Radio value="2" />
      Compact
    </Flex>
  </Text>
</RadioGroup.Root>
`}</CodeBlock>
      </Section>

      <Section {...toc[6]}>
        <Demo>
          <Flex direction="column" gap="2">
            {radioVariants.map((variant) => (
              <Row key={variant} label={variant}>
                <Radio value="0" variant={variant} disabled aria-label={`${variant}, checked`} />
                <Radio value="1" variant={variant} disabled aria-label={`${variant}, unchecked`} />
              </Row>
            ))}
          </Flex>
        </Demo>
      </Section>
    </DocsPage>
  );
}
