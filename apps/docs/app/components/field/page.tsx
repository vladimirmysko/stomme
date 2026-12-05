import type { Metadata } from 'next';
import {
  Code,
  Field,
  fieldSizes,
  fieldVariants,
  Flex,
  Grid,
  IconButton,
  Kbd,
} from '@vladimirmysko/stomme';
import {
  BookmarkIcon,
  Cross2Icon,
  DotsHorizontalIcon,
  MagnifyingGlassIcon,
} from '@vladimirmysko/stomme/icons';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Field' };

const toc = [
  { id: 'variant-and-size', title: 'Variant and size' },
  { id: 'slots', title: 'Slots' },
  { id: 'colour-and-radius', title: 'Colour and radius' },
  { id: 'states', title: 'States' },
  { id: 'label-and-validation', title: 'Label and validation' },
  { id: 'gap', title: 'Gap' },
] as const;

export default function FieldPage() {
  return (
    <DocsPage
      title="Field"
      description="A text input with its label, description and errors. Base UI's Field, with Radix Themes' TextField as the control."
      toc={toc}
    >
      <Demo>
        <Field.Root>
          <Field.Label>Name</Field.Label>
          <Field.Control placeholder="Ada Lovelace" />
          <Field.Description>Visible on your profile</Field.Description>
        </Field.Root>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { Field } from '@vladimirmysko/stomme';

<Field.Root>
  <Field.Label />
  <Field.Control>
    <Field.Slot />
  </Field.Control>
  <Field.Description />
  <Field.Error />
</Field.Root>
`}</CodeBlock>

      <Section {...toc[0]}>
        <P>
          <Code>Field.Control</Code> takes a <Code>variant</Code> (<Code>classic</Code>,{' '}
          <Code>surface</Code>, <Code>soft</Code>) and a <Code>size</Code> (
          <Code>&quot;1&quot;</Code> to <Code>&quot;3&quot;</Code>, which can be responsive).
        </P>
        <Demo layout="stretch">
          <Grid columns={{ initial: '1', sm: '3' }} gap="3">
            {fieldVariants.map((variant) => (
              <Flex key={variant} direction="column" gap="3">
                {fieldSizes.map((size) => (
                  <Field.Control
                    key={size}
                    variant={variant}
                    size={size}
                    placeholder={`${variant}, size ${size}`}
                    aria-label={`${variant}, size ${size}`}
                  />
                ))}
              </Flex>
            ))}
          </Grid>
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>Field.Slot</Code> holds an icon, a button or text beside the input. Without{' '}
          <Code>side</Code>, the first slot sits at the start and any after it at the end; set{' '}
          <Code>side=&quot;left&quot;</Code> or <Code>side=&quot;right&quot;</Code> to place one
          yourself.
        </P>
        <CodeBlock>{`
<Field.Control placeholder="Search the docs">
  <Field.Slot>
    <MagnifyingGlassIcon />
  </Field.Slot>
  <Field.Slot side="right">
    <IconButton variant="ghost" size="1" aria-label="More">
      <DotsHorizontalIcon />
    </IconButton>
  </Field.Slot>
</Field.Control>
`}</CodeBlock>
        <Demo layout="stretch">
          <Grid columns={{ initial: '1', sm: '3' }} gap="3">
            {fieldSizes.map((size) => (
              <Field.Control
                key={size}
                size={size}
                placeholder="Search the docs"
                aria-label="Search the docs"
              >
                <Field.Slot>
                  <MagnifyingGlassIcon />
                </Field.Slot>
                <Field.Slot side="right">
                  <IconButton variant="ghost" size={size === '3' ? '2' : '1'} aria-label="More">
                    <DotsHorizontalIcon />
                  </IconButton>
                </Field.Slot>
              </Field.Control>
            ))}
          </Grid>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>
          <Code>color</Code> tints the control, and a slot can take its own. <Code>radius</Code>{' '}
          overrides the Theme&apos;s.
        </P>
        <Demo layout="stretch">
          <Grid columns={{ initial: '1', sm: '2' }} gap="3">
            <Field.Control
              variant="soft"
              color="crimson"
              placeholder="Crimson, soft"
              aria-label="Crimson"
            />
            <Field.Control radius="full" placeholder="Full radius" aria-label="Full radius">
              <Field.Slot color="jade">
                <BookmarkIcon />
              </Field.Slot>
            </Field.Control>
            <Field.Control
              radius="none"
              variant="classic"
              placeholder="No radius"
              aria-label="No radius"
            />
            <Field.Control
              size={{ initial: '1', md: '3' }}
              placeholder="Size 1, 3 from md"
              aria-label="Responsive"
            >
              <Field.Slot side="right">
                <Kbd>⌘K</Kbd>
              </Field.Slot>
            </Field.Control>
          </Grid>
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <P>
          <Code>disabled</Code>, <Code>readOnly</Code>, and native types such as <Code>date</Code>{' '}
          and <Code>password</Code>.
        </P>
        <Demo layout="stretch">
          <Grid columns={{ initial: '1', sm: '3' }} gap="3">
            {fieldVariants.map((variant) => (
              <Flex key={variant} direction="column" gap="3">
                <Field.Control
                  variant={variant}
                  disabled
                  placeholder="Disabled"
                  aria-label="Disabled"
                />
                <Field.Control
                  variant={variant}
                  readOnly
                  defaultValue="Read only"
                  aria-label="Read only"
                />
                <Field.Control variant={variant} type="date" aria-label="Date" />
                <Field.Control
                  variant={variant}
                  type="password"
                  defaultValue="secret"
                  aria-label="Password"
                >
                  <Field.Slot side="right">
                    <Cross2Icon />
                  </Field.Slot>
                </Field.Control>
              </Flex>
            ))}
          </Grid>
        </Demo>
      </Section>

      <Section {...toc[4]}>
        <P>
          <Code>Field.Root</Code> ties the label, description and errors to the control. Each{' '}
          <Code>Field.Error</Code> shows for the validity state it <Code>match</Code>es. These
          validate on blur: type an invalid address, or type and clear the name.
        </P>
        <CodeBlock>{`
<Field.Root validationMode="onBlur">
  <Field.Label>Email</Field.Label>
  <Field.Control type="email" required />
  <Field.Error match="valueMissing">Please enter an email address</Field.Error>
  <Field.Error match="typeMismatch">That doesn't look like an email address</Field.Error>
</Field.Root>
`}</CodeBlock>
        <Demo layout="stretch">
          <Grid columns={{ initial: '1', sm: '2' }} gap="5">
            <Field.Root validationMode="onBlur">
              <Field.Label>Name</Field.Label>
              <Field.Control required placeholder="Ada Lovelace" />
              <Field.Description>Visible on your profile</Field.Description>
              <Field.Error match="valueMissing">Please enter your name</Field.Error>
            </Field.Root>
            <Field.Root validationMode="onBlur">
              <Field.Label>Email</Field.Label>
              <Field.Control type="email" required placeholder="ada@example.com" />
              <Field.Error match="valueMissing">Please enter an email address</Field.Error>
              <Field.Error match="typeMismatch">
                That doesn&apos;t look like an email address
              </Field.Error>
            </Field.Root>
          </Grid>
        </Demo>
        <P>
          <Code>invalid</Code> on <Code>Field.Root</Code> marks the field invalid from outside, for
          errors the server returns.
        </P>
        <Demo layout="stretch">
          <Grid columns={{ initial: '1', sm: '3' }} gap="5">
            {fieldVariants.map((variant) => (
              <Field.Root key={variant} invalid>
                <Field.Label>Username</Field.Label>
                <Field.Control variant={variant} defaultValue="ada!">
                  <Field.Slot>@</Field.Slot>
                </Field.Control>
                <Field.Error match>Letters and numbers only</Field.Error>
              </Field.Root>
            ))}
          </Grid>
        </Demo>
      </Section>

      <Section {...toc[5]}>
        <P>
          <Code>gap</Code> on <Code>Field.Root</Code> spaces its parts: <Code>&quot;2&quot;</Code>{' '}
          by default, <Code>&quot;1&quot;</Code> here, and a responsive{' '}
          <Code>&#123;&#123; initial: &apos;1&apos;, md: &apos;4&apos; &#125;&#125;</Code>.
        </P>
        <Demo layout="stretch">
          <Grid columns={{ initial: '1', sm: '3' }} gap="5" align="start">
            {([undefined, '1', { initial: '1', md: '4' }] as const).map((gap, index) => (
              <Field.Root key={index} gap={gap}>
                <Field.Label>Name</Field.Label>
                <Field.Control placeholder="Ada Lovelace" />
                <Field.Description>Visible on your profile</Field.Description>
              </Field.Root>
            ))}
          </Grid>
        </Demo>
      </Section>
    </DocsPage>
  );
}
