import type { Metadata } from 'next';
import {
  Code,
  Flex,
  Progress,
  progressSizes,
  progressVariants,
  themeRadii,
} from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Progress' };

const toc = [
  { id: 'size', title: 'Size' },
  { id: 'variant', title: 'Variant' },
  { id: 'colour', title: 'Colour' },
  { id: 'high-contrast', title: 'High contrast' },
  { id: 'radius', title: 'Radius' },
  { id: 'indeterminate', title: 'Indeterminate' },
  { id: 'range', title: 'Range' },
] as const;

const colors = ['indigo', 'cyan', 'orange', 'crimson'] as const;

export default function ProgressPage() {
  return (
    <DocsPage
      title="Progress"
      description="Shows how far along a task is, or that it is under way."
      toc={toc}
    >
      <Demo>
        <Flex width="300px">
          <Progress value={40} aria-label="Uploading" />
        </Flex>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { Progress } from '@vladimirmysko/stomme';

<Progress value={40} aria-label="Uploading" />
`}</CodeBlock>
      <P>
        Built on Base UI&rsquo;s Progress. <Code>ref</Code>, <Code>render</Code> and every other
        prop go to the root, a <Code>div</Code> with <Code>role=&quot;progressbar&quot;</Code>; name
        it with <Code>aria-label</Code> or <Code>aria-labelledby</Code>. It grows to fill a flex
        row, and is as wide as its container otherwise.
      </P>

      <Section {...toc[0]}>
        <P>
          Three sizes: 4px, 6px and 8px tall. <Code>size</Code> is responsive.
        </P>
        <Demo>
          <Flex direction="column" gap="4" width="300px">
            {progressSizes.map((size) => (
              <Progress key={size} size={size} value={50} aria-label={`Size ${size}`} />
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>surface</Code> (the default), <Code>classic</Code> or <Code>soft</Code>.
        </P>
        <Demo>
          <Flex direction="column" gap="4" width="300px">
            {progressVariants.map((variant) => (
              <Progress key={variant} variant={variant} value={50} aria-label={variant} />
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <Demo>
          <Flex direction="column" gap="4" width="300px">
            {colors.map((color) => (
              <Progress key={color} color={color} value={50} aria-label={color} />
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <Demo>
          <Flex direction="column" gap="4" width="300px">
            {colors.map((color) => (
              <Flex key={color} gap="4">
                <Progress color={color} value={50} aria-label={color} />
                <Progress
                  color={color}
                  highContrast
                  value={50}
                  aria-label={`${color}, high contrast`}
                />
              </Flex>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[4]}>
        <P>Overrides the Theme&rsquo;s radius for this bar only.</P>
        <Demo>
          <Flex direction="column" gap="4" width="300px">
            {themeRadii.map((radius) => (
              <Progress key={radius} radius={radius} size="3" value={50} aria-label={radius} />
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[5]}>
        <P>
          Without a <Code>value</Code> (or with <Code>null</Code>) the bar is indeterminate: it
          fills up over <Code>duration</Code>, <Code>5s</Code> by default, then pulses. Set{' '}
          <Code>duration</Code> to about how long the task takes; once a value is known, pass it and
          the bar moves there.
        </P>
        <Demo>
          <Flex direction="column" gap="4" width="300px">
            {progressVariants.map((variant) => (
              <Progress key={variant} variant={variant} aria-label={variant} />
            ))}
            <Progress duration="30s" aria-label="30 seconds" />
          </Flex>
        </Demo>
        <CodeBlock>{`
<Progress duration="30s" aria-label="Preparing the export" />
`}</CodeBlock>
      </Section>

      <Section {...toc[6]}>
        <P>
          <Code>value</Code> runs from <Code>min</Code> to <Code>max</Code>, 0 and 100 by default,
          and is clamped to them. At <Code>max</Code> the root gets <Code>data-complete</Code>;
          screen readers hear the value as a percentage unless <Code>format</Code> or{' '}
          <Code>getAriaValueText</Code> says otherwise.
        </P>
        <Demo>
          <Flex width="300px">
            <Progress value={3} max={8} aria-label="Uploading" />
          </Flex>
        </Demo>
        <CodeBlock>{`
<Progress
  value={3}
  max={8}
  getAriaValueText={(_, value) => \`\${value} of 8 files\`}
  aria-label="Uploading"
/>
`}</CodeBlock>
      </Section>
    </DocsPage>
  );
}
