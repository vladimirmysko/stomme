import type { Metadata } from 'next';
import {
  Code,
  Field,
  Flex,
  Slider,
  sliderSizes,
  sliderVariants,
  themeRadii,
} from '@vladimirmysko/stomme';

import { PriceRangeSlider } from '../../_components/price-range-slider';
import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Slider' };

const toc = [
  { id: 'size', title: 'Size' },
  { id: 'variant', title: 'Variant' },
  { id: 'colour', title: 'Colour' },
  { id: 'high-contrast', title: 'High contrast' },
  { id: 'radius', title: 'Radius' },
  { id: 'range', title: 'Range' },
  { id: 'step', title: 'Step and bounds' },
  { id: 'orientation', title: 'Orientation' },
  { id: 'disabled', title: 'Disabled' },
  { id: 'field', title: 'In a field' },
] as const;

const colors = ['indigo', 'cyan', 'orange', 'crimson'] as const;

export default function SliderPage() {
  return (
    <DocsPage
      title="Slider"
      description="Picks a value, or a range of values, from a continuous scale."
      toc={toc}
    >
      <Demo>
        <Flex width="300px">
          <Slider defaultValue={50} aria-label="Volume" />
        </Flex>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { Slider } from '@vladimirmysko/stomme';

<Slider defaultValue={50} aria-label="Volume" />
`}</CodeBlock>
      <P>
        Built on Base UI&rsquo;s Slider. A number <Code>value</Code> or <Code>defaultValue</Code>{' '}
        gives one thumb, an array a range with a thumb per entry; without either there is one thumb
        at <Code>min</Code>. As in Radix, the thumbs stay within the track at either end (Base
        UI&rsquo;s <Code>thumbAlignment=&quot;edge&quot;</Code>; pass <Code>center</Code> to let
        them overhang). <Code>ref</Code>, <Code>render</Code> and every other prop go to the root, a{' '}
        <Code>div</Code> with <Code>role=&quot;group&quot;</Code>; <Code>aria-label</Code> names it
        and every thumb, each an <Code>input type=&quot;range&quot;</Code>. It grows to fill a flex
        row, and is as wide as its container otherwise.
      </P>

      <Section {...toc[0]}>
        <P>
          Three sizes: 6px, 8px and 10px tracks. <Code>size</Code> is responsive.
        </P>
        <Demo>
          <Flex direction="column" gap="4" width="300px">
            {sliderSizes.map((size) => (
              <Slider key={size} size={size} defaultValue={50} aria-label={`Size ${size}`} />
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
            {sliderVariants.map((variant) => (
              <Slider key={variant} variant={variant} defaultValue={50} aria-label={variant} />
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <Demo>
          <Flex direction="column" gap="4" width="300px">
            {colors.map((color) => (
              <Slider key={color} color={color} defaultValue={50} aria-label={color} />
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <Demo>
          <Flex direction="column" gap="4" width="300px">
            {colors.map((color) => (
              <Flex key={color} gap="4">
                <Slider color={color} defaultValue={50} aria-label={color} />
                <Slider
                  color={color}
                  highContrast
                  defaultValue={50}
                  aria-label={`${color}, high contrast`}
                />
              </Flex>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[4]}>
        <P>Overrides the Theme&rsquo;s radius for this slider only.</P>
        <Demo>
          <Flex direction="column" gap="4" width="300px">
            {themeRadii.map((radius) => (
              <Slider key={radius} radius={radius} defaultValue={50} aria-label={radius} />
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[5]}>
        <P>
          An array gives a thumb per value. Name each with <Code>getAriaLabel</Code>;{' '}
          <Code>minStepsBetweenValues</Code> keeps them apart and{' '}
          <Code>thumbCollisionBehavior</Code> says what happens when they meet.
        </P>
        <Demo>
          <Flex width="300px">
            <PriceRangeSlider />
          </Flex>
        </Demo>
        <CodeBlock>{`
<Slider
  defaultValue={[25, 75]}
  minStepsBetweenValues={10}
  getAriaLabel={(index) => (index === 0 ? 'Minimum price' : 'Maximum price')}
/>
`}</CodeBlock>
      </Section>

      <Section {...toc[6]}>
        <P>
          Values run from <Code>min</Code> to <Code>max</Code>, 0 and 100 by default, in steps of{' '}
          <Code>step</Code>; Page Up, Page Down and Shift with an arrow key move by{' '}
          <Code>largeStep</Code>. <Code>onValueChange</Code> fires as the thumb moves,{' '}
          <Code>onValueCommitted</Code> when it is let go.
        </P>
        <Demo>
          <Flex width="300px">
            <Slider defaultValue={2} min={0} max={5} step={0.5} aria-label="Rating" />
          </Flex>
        </Demo>
        <CodeBlock>{`
<Slider defaultValue={2} min={0} max={5} step={0.5} aria-label="Rating" />
`}</CodeBlock>
      </Section>

      <Section {...toc[7]}>
        <P>A vertical slider grows to its container&rsquo;s height; it fills from the bottom.</P>
        <Demo>
          <Flex gap="6" height="160px">
            {sliderSizes.map((size) => (
              <Slider
                key={size}
                orientation="vertical"
                size={size}
                defaultValue={50}
                aria-label={`Size ${size}`}
              />
            ))}
          </Flex>
        </Demo>
        <CodeBlock>{`
<Flex height="160px">
  <Slider orientation="vertical" defaultValue={50} aria-label="Volume" />
</Flex>
`}</CodeBlock>
      </Section>

      <Section {...toc[8]}>
        <Demo>
          <Flex direction="column" gap="4" width="300px">
            {sliderVariants.map((variant) => (
              <Slider
                key={variant}
                variant={variant}
                disabled
                defaultValue={50}
                aria-label={variant}
              />
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[9]}>
        <P>
          In a <Code>Field.Root</Code>, <Code>Field.Label</Code> names it and{' '}
          <Code>Field.Description</Code> describes it; with a <Code>name</Code> it submits its value
          with the form.
        </P>
        <Demo>
          <Flex width="300px">
            <Field.Root style={{ flexGrow: 1 }}>
              <Field.Label>Brightness</Field.Label>
              <Slider name="brightness" defaultValue={70} />
              <Field.Description>Applies to every display.</Field.Description>
            </Field.Root>
          </Flex>
        </Demo>
        <CodeBlock>{`
<Field.Root>
  <Field.Label>Brightness</Field.Label>
  <Slider name="brightness" defaultValue={70} />
  <Field.Description>Applies to every display.</Field.Description>
</Field.Root>
`}</CodeBlock>
      </Section>
    </DocsPage>
  );
}
