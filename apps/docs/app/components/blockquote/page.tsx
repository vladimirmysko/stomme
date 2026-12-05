import type { Metadata } from 'next';
import { Blockquote, Code } from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Blockquote' };

const toc = [
  { id: 'usage', title: 'Usage' },
  { id: 'colour', title: 'Colour' },
] as const;

export default function BlockquotePage() {
  return (
    <DocsPage
      title="Blockquote"
      description="Sets a longer passage apart from the text around it, with a bar in the accent colour at its start."
      toc={toc}
    >
      <Section {...toc[0]}>
        <P>
          Blockquote is a Text: it takes the same <Code>size</Code>, <Code>weight</Code> and{' '}
          <Code>color</Code> props.
        </P>
        <CodeBlock>{`
import { Blockquote } from '@vladimirmysko/stomme';

<Blockquote>…</Blockquote>
`}</CodeBlock>
        <Demo layout="stretch">
          <Blockquote>
            A blockquote sets a longer passage apart from the text around it, with a bar in the
            accent colour at its start.
          </Blockquote>
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <Demo layout="stretch">
          <Blockquote color="jade" size="4">
            In jade, at size 4.
          </Blockquote>
        </Demo>
      </Section>
    </DocsPage>
  );
}
