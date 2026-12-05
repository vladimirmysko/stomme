import type { Metadata } from 'next';
import {
  Code,
  Field,
  Flex,
  Switch,
  switchSizes,
  switchVariants,
  Text,
  themeRadii,
} from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Switch' };

const toc = [
  { id: 'size', title: 'Size' },
  { id: 'variant', title: 'Variant' },
  { id: 'colour', title: 'Colour' },
  { id: 'high-contrast', title: 'High contrast' },
  { id: 'radius', title: 'Radius' },
  { id: 'alignment', title: 'Alignment' },
  { id: 'disabled', title: 'Disabled' },
  { id: 'forms', title: 'Forms' },
] as const;

const colors = ['indigo', 'cyan', 'orange', 'crimson'] as const;

export default function SwitchPage() {
  return (
    <DocsPage title="Switch" description="A control that turns a setting on or off." toc={toc}>
      <Demo>
        <Text render={<label />} size="2">
          <Flex render={<span />} gap="2">
            <Switch defaultChecked />
            Sync settings
          </Flex>
        </Text>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { Switch } from '@vladimirmysko/stomme';

<Switch defaultChecked />
`}</CodeBlock>
      <P>
        Built on Base UI&rsquo;s Switch. <Code>ref</Code>, <Code>render</Code> and every other prop
        go to the root, a <Code>span</Code> with <Code>role=&quot;switch&quot;</Code>; Base UI
        renders a hidden <Code>input</Code> beside it, which takes the <Code>id</Code> and is
        submitted with forms.
      </P>

      <Section {...toc[0]}>
        <P>
          Three sizes: 16px, 20px and 24px tall. <Code>size</Code> is responsive.
        </P>
        <Demo>
          {switchSizes.map((size) => (
            <Switch key={size} size={size} defaultChecked aria-label={`Size ${size}`} />
          ))}
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>surface</Code> (the default), <Code>classic</Code> or <Code>soft</Code>.
        </P>
        <Demo>
          <Flex direction="column" gap="2">
            {switchVariants.map((variant) => (
              <Flex key={variant} gap="2">
                <Switch variant={variant} aria-label={`${variant}, off`} />
                <Switch variant={variant} defaultChecked aria-label={`${variant}, on`} />
              </Flex>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <Demo>
          {colors.map((color) => (
            <Switch key={color} color={color} defaultChecked aria-label={color} />
          ))}
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <Demo>
          <Flex direction="column" gap="2">
            {switchVariants.map((variant) => (
              <Flex key={variant} gap="2">
                {colors.map((color) => (
                  <Switch
                    key={color}
                    variant={variant}
                    color={color}
                    defaultChecked
                    aria-label={`${variant}, ${color}`}
                  />
                ))}
                {colors.map((color) => (
                  <Switch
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
          Overrides the Theme&rsquo;s radius for this switch only. Below <Code>medium</Code> the
          track has corners; from <Code>medium</Code> up it is a pill.
        </P>
        <Demo>
          {themeRadii.map((radius) => (
            <Switch key={radius} radius={radius} defaultChecked aria-label={radius} />
          ))}
        </Demo>
      </Section>

      <Section {...toc[5]}>
        <P>
          Inside a Text, the switch is as tall as a line of it, so it lines up with the first line,
          at every size. Wrap both in a <Code>label</Code> (a Text rendered as one), and a press on
          the text turns it on or off too.
        </P>
        <Demo>
          <Flex direction="column" gap="3">
            {switchSizes.map((size) => (
              <Text key={size} render={<label />} size={size}>
                <Flex render={<span />} gap="2">
                  <Switch size={size} defaultChecked />
                  Sync settings
                </Flex>
              </Text>
            ))}
          </Flex>
        </Demo>
        <CodeBlock>{`
<Text render={<label />} size="2">
  <Flex render={<span />} gap="2">
    <Switch defaultChecked />
    Sync settings
  </Flex>
</Text>
`}</CodeBlock>
      </Section>

      <Section {...toc[6]}>
        <Demo>
          <Flex direction="column" gap="2">
            {switchVariants.map((variant) => (
              <Flex key={variant} gap="2">
                <Switch variant={variant} disabled aria-label={`${variant}, off`} />
                <Switch variant={variant} disabled defaultChecked aria-label={`${variant}, on`} />
              </Flex>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[7]}>
        <P>
          A switch that is on submits its <Code>value</Code> (<Code>&quot;on&quot;</Code> without
          one) under its <Code>name</Code>; <Code>uncheckedValue</Code> submits something when it is
          off. In a <Code>Field.Root</Code>, <Code>Field.Label</Code> names it, and a{' '}
          <Code>required</Code> switch that fails validation turns red.
        </P>
        <Demo>
          <Field.Root>
            <Field.Label>
              <Flex render={<span />} gap="2">
                <Switch name="notifications" />
                Email me about new comments
              </Flex>
            </Field.Label>
          </Field.Root>
        </Demo>
        <CodeBlock>{`
<Field.Root>
  <Field.Label>
    <Flex render={<span />} gap="2">
      <Switch name="notifications" />
      Email me about new comments
    </Flex>
  </Field.Label>
</Field.Root>
`}</CodeBlock>
      </Section>
    </DocsPage>
  );
}
