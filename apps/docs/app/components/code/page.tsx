import type { Metadata } from 'next';
import { Code, codeVariants, Link } from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Code' };

const toc = [
  { id: 'variant', title: 'Variant' },
  { id: 'colour', title: 'Colour' },
  { id: 'inside-a-link', title: 'Inside a link' },
] as const;

export default function CodePage() {
  return (
    <DocsPage
      title="Code"
      description="Inline code, tinted with the accent colour. Without a size it follows the text around it."
      toc={toc}
    >
      <Section {...toc[0]}>
        <P>
          <Code>variant</Code> is <Code>solid</Code>, <Code>soft</Code> (the default),{' '}
          <Code>outline</Code> or <Code>ghost</Code>.
        </P>
        <CodeBlock>{`
import { Code } from '@vladimirmysko/stomme';

<Code variant="soft">bun add @vladimirmysko/stomme</Code>
`}</CodeBlock>
        <Demo>
          {codeVariants.map((variant) => (
            <Code key={variant} variant={variant}>
              {variant}
            </Code>
          ))}
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>color</Code> takes any accent colour; <Code>highContrast</Code> darkens it.
        </P>
        <Demo>
          {codeVariants.map((variant) => (
            <Code key={variant} variant={variant} color="jade" highContrast>
              {variant}
            </Code>
          ))}
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>Code can go inside a Link to make linked code.</P>
        <Demo>
          <Link href="#inside-a-link">
            <Code>linked code</Code>
          </Link>
        </Demo>
      </Section>
    </DocsPage>
  );
}
