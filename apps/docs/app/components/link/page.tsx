import type { Metadata } from 'next';
import { Code, Link, linkUnderlines, Text } from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Link' };

const toc = [
  { id: 'underline', title: 'Underline' },
  { id: 'colour', title: 'Colour' },
  { id: 'router-links', title: 'Router links' },
] as const;

export default function LinkPage() {
  return (
    <DocsPage
      title="Link"
      description="A link in the accent colour: an a element that is also a Text, with its size, weight and colour props."
      toc={toc}
    >
      <Section {...toc[0]}>
        <P>
          <Code>underline</Code> is <Code>auto</Code> (the default), <Code>always</Code>,{' '}
          <Code>hover</Code> or <Code>none</Code>.
        </P>
        <CodeBlock>{`
import { Link } from '@vladimirmysko/stomme';

<Link href="/docs" underline="always">Read the docs</Link>
`}</CodeBlock>
        <Demo>
          {linkUnderlines.map((underline) => (
            <Link key={underline} href="#underline" underline={underline}>
              underline {underline}
            </Link>
          ))}
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>highContrast</Code> darkens the link. A Link without its own <Code>color</Code>{' '}
          inside coloured text takes the darkest step of that colour, underlined.
        </P>
        <Demo>
          <Link href="#colour" highContrast>
            High contrast
          </Link>
          <Text color="amber">
            Amber text with <Link href="#colour">a link</Link>
          </Text>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>Compose a router&apos;s link through the render prop to navigate on the client.</P>
        <CodeBlock>{`
import NextLink from 'next/link';

<Link render={<NextLink href="/theming" />}>Theming</Link>
`}</CodeBlock>
      </Section>
    </DocsPage>
  );
}
