import type { Metadata } from 'next';
import {
  Code,
  Field,
  Flex,
  Grid,
  TextArea,
  textAreaResizes,
  textAreaSizes,
  textAreaVariants,
} from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Text Area' };

const toc = [
  { id: 'size', title: 'Size' },
  { id: 'variant', title: 'Variant' },
  { id: 'colour-and-radius', title: 'Colour and radius' },
  { id: 'resize', title: 'Resize' },
  { id: 'states', title: 'States' },
  { id: 'in-a-field', title: 'In a field' },
] as const;

export default function TextAreaPage() {
  return (
    <DocsPage
      title="Text Area"
      description="A multi-line text input. Base UI's Field control as a textarea, with Radix Themes' TextArea look."
      toc={toc}
    >
      <Demo layout="stretch">
        <TextArea placeholder="Reply to comment…" />
      </Demo>
      <CodeBlock title="Anatomy">{`
import { TextArea } from '@vladimirmysko/stomme';

<TextArea placeholder="Reply to comment…" />
`}</CodeBlock>
      <P>
        Built on Base UI&rsquo;s <Code>Field.Control</Code>, rendered as a <Code>textarea</Code>.
        The box takes <Code>size</Code>, <Code>variant</Code>, <Code>color</Code>,{' '}
        <Code>radius</Code>, <Code>resize</Code>, the margins, <Code>className</Code> and{' '}
        <Code>style</Code>; <Code>ref</Code>, <Code>render</Code> and every other prop go to the{' '}
        <Code>textarea</Code>.
      </P>

      <Section {...toc[0]}>
        <P>
          At least 48px, 64px or 80px tall. <Code>size</Code> is responsive.
        </P>
        <Demo layout="stretch">
          <Flex direction="column" gap="3">
            {textAreaSizes.map((size) => (
              <TextArea
                key={size}
                size={size}
                placeholder={`Size ${size}`}
                aria-label={`Size ${size}`}
              />
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>surface</Code> (the default), <Code>classic</Code> or <Code>soft</Code>.
        </P>
        <Demo layout="stretch">
          <Grid columns={{ initial: '1', sm: '3' }} gap="3">
            {textAreaVariants.map((variant) => (
              <TextArea
                key={variant}
                variant={variant}
                placeholder={variant}
                aria-label={variant}
              />
            ))}
          </Grid>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>
          <Code>color</Code> tints the soft variant and the focus ring. <Code>radius</Code>{' '}
          overrides the Theme&apos;s.
        </P>
        <Demo layout="stretch">
          <Grid columns={{ initial: '1', sm: '3' }} gap="3">
            <TextArea variant="soft" color="crimson" placeholder="Crimson" aria-label="Crimson" />
            <TextArea variant="soft" color="cyan" placeholder="Cyan" aria-label="Cyan" />
            <TextArea radius="none" placeholder="No radius" aria-label="No radius" />
          </Grid>
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <P>
          <Code>resize</Code> lets people drag the box larger: <Code>none</Code> (the default),{' '}
          <Code>vertical</Code>, <Code>horizontal</Code> or <Code>both</Code>, responsive.
        </P>
        <Demo layout="stretch">
          <Grid columns={{ initial: '1', sm: '2' }} gap="3">
            {textAreaResizes.map((resize) => (
              <TextArea
                key={resize}
                resize={resize}
                placeholder={`resize="${resize}"`}
                aria-label={resize}
              />
            ))}
          </Grid>
        </Demo>
      </Section>

      <Section {...toc[4]}>
        <P>
          <Code>disabled</Code> and <Code>readOnly</Code>, in each variant.
        </P>
        <Demo layout="stretch">
          <Grid columns={{ initial: '1', sm: '3' }} gap="3">
            {textAreaVariants.map((variant) => (
              <Flex key={variant} direction="column" gap="3">
                <TextArea variant={variant} disabled placeholder="Disabled" aria-label="Disabled" />
                <TextArea
                  variant={variant}
                  readOnly
                  defaultValue="Read only"
                  aria-label="Read only"
                />
              </Flex>
            ))}
          </Grid>
        </Demo>
      </Section>

      <Section {...toc[5]}>
        <P>
          In a <Code>Field.Root</Code>, a text area is labelled, described and validated like{' '}
          <Code>Field.Control</Code>, and turns red when invalid. This one validates on blur: type
          and clear it.
        </P>
        <CodeBlock>{`
<Field.Root validationMode="onBlur">
  <Field.Label>Feedback</Field.Label>
  <TextArea required />
  <Field.Error match="valueMissing">Please tell us something</Field.Error>
</Field.Root>
`}</CodeBlock>
        <Demo layout="stretch">
          <Grid columns={{ initial: '1', sm: '2' }} gap="5">
            <Field.Root validationMode="onBlur">
              <Field.Label>Feedback</Field.Label>
              <TextArea required placeholder="What could be better?" />
              <Field.Description>Shared with the team</Field.Description>
              <Field.Error match="valueMissing">Please tell us something</Field.Error>
            </Field.Root>
            <Field.Root invalid>
              <Field.Label>Bio</Field.Label>
              <TextArea variant="soft" defaultValue="Way too long" />
              <Field.Error match>Keep it under 160 characters</Field.Error>
            </Field.Root>
          </Grid>
        </Demo>
      </Section>
    </DocsPage>
  );
}
