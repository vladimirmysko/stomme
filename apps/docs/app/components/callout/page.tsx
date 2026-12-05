import type { Metadata } from 'next';
import { Callout, calloutSizes, calloutVariants, Code, Flex, Link } from '@vladimirmysko/stomme';
import { ExclamationTriangleIcon, InfoCircledIcon } from '@vladimirmysko/stomme/icons';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Callout' };

const toc = [
  { id: 'size', title: 'Size' },
  { id: 'variant', title: 'Variant' },
  { id: 'colour', title: 'Colour' },
  { id: 'high-contrast', title: 'High contrast' },
  { id: 'as-an-alert', title: 'As an alert' },
] as const;

const message = 'You will need admin privileges to install and access this application.';

export default function CalloutPage() {
  return (
    <DocsPage
      title="Callout"
      description="A short message that stands out from the content around it."
      toc={toc}
    >
      <Demo>
        <Callout.Root>
          <Callout.Icon>
            <InfoCircledIcon />
          </Callout.Icon>
          <Callout.Text>{message}</Callout.Text>
        </Callout.Root>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { Callout } from '@vladimirmysko/stomme';
import { InfoCircledIcon } from '@vladimirmysko/stomme/icons';

<Callout.Root>
  <Callout.Icon>
    <InfoCircledIcon />
  </Callout.Icon>
  <Callout.Text>You will need admin privileges.</Callout.Text>
</Callout.Root>
`}</CodeBlock>
      <P>
        <Code>Callout.Root</Code> is a <Code>div</Code>, <Code>Callout.Icon</Code> a{' '}
        <Code>div</Code> centred on the first line of text and <Code>Callout.Text</Code> a Text
        rendered as a <Code>p</Code>. Base UI has no callout, so every part is built on its{' '}
        <Code>useRender</Code>, like the typography components, and runs on the server.
      </P>

      <Section {...toc[0]}>
        <P>
          Three sizes. <Code>size</Code> is responsive; <Code>2</Code> by default. It sets the
          padding, the gaps and the size of <Code>Callout.Text</Code>, which takes its own{' '}
          <Code>size</Code> too.
        </P>
        <Demo>
          <Flex direction="column" align="start" gap="3">
            {calloutSizes.map((size) => (
              <Callout.Root key={size} size={size}>
                <Callout.Icon>
                  <InfoCircledIcon />
                </Callout.Icon>
                <Callout.Text>{message}</Callout.Text>
              </Callout.Root>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>soft</Code> (the default), <Code>surface</Code> or <Code>outline</Code>.
        </P>
        <Demo>
          <Flex direction="column" gap="3" width="100%">
            {calloutVariants.map((variant) => (
              <Callout.Root key={variant} variant={variant}>
                <Callout.Icon>
                  <InfoCircledIcon />
                </Callout.Icon>
                <Callout.Text>{message}</Callout.Text>
              </Callout.Root>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <Demo>
          <Flex direction="column" gap="3" width="100%">
            {(['blue', 'green', 'red'] as const).map((color) => (
              <Callout.Root key={color} color={color}>
                <Callout.Icon>
                  <InfoCircledIcon />
                </Callout.Icon>
                <Callout.Text>{message}</Callout.Text>
              </Callout.Root>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <Demo>
          <Flex direction="column" gap="3" width="100%">
            <Callout.Root color="gray" variant="soft">
              <Callout.Icon>
                <InfoCircledIcon />
              </Callout.Icon>
              <Callout.Text>{message}</Callout.Text>
            </Callout.Root>
            <Callout.Root color="gray" variant="soft" highContrast>
              <Callout.Icon>
                <InfoCircledIcon />
              </Callout.Icon>
              <Callout.Text>{message}</Callout.Text>
            </Callout.Root>
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[4]}>
        <P>
          A callout says nothing to assistive technology by itself. Give one that appears in
          response to an action <Code>role=&quot;alert&quot;</Code>, so it is announced.
        </P>
        <Demo>
          <Callout.Root color="red" role="alert">
            <Callout.Icon>
              <ExclamationTriangleIcon />
            </Callout.Icon>
            <Callout.Text>
              Access denied. Please contact the{' '}
              <Link href="#as-an-alert">network administrator</Link> to view this page.
            </Callout.Text>
          </Callout.Root>
        </Demo>
        <CodeBlock>{`
<Callout.Root color="red" role="alert">
  <Callout.Icon>
    <ExclamationTriangleIcon />
  </Callout.Icon>
  <Callout.Text>
    Access denied. Please contact the{' '}
    <Link href="/admins">network administrator</Link> to view this page.
  </Callout.Text>
</Callout.Root>
`}</CodeBlock>
      </Section>
    </DocsPage>
  );
}
