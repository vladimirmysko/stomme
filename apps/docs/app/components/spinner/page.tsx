import type { Metadata } from 'next';
import { Button, Code, Spinner, spinnerSizes, Text } from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Spinner' };

const toc = [
  { id: 'size', title: 'Size' },
  { id: 'with-children', title: 'With children' },
] as const;

export default function SpinnerPage() {
  return (
    <DocsPage title="Spinner" description="A loading indicator in the text colour." toc={toc}>
      <Section {...toc[0]}>
        <P>
          <Code>size</Code> is <Code>&quot;1&quot;</Code>, <Code>&quot;2&quot;</Code> (the default)
          or <Code>&quot;3&quot;</Code>: 12px, 16px or 20px at 100% scaling.
        </P>
        <CodeBlock>{`
import { Spinner } from '@vladimirmysko/stomme';

<Spinner size="3" />
`}</CodeBlock>
        <Demo>
          {spinnerSizes.map((size) => (
            <Spinner key={size} size={size} />
          ))}
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          With children, a Spinner takes their place while <Code>loading</Code> and keeps their
          size, so the layout doesn&apos;t jump. Set <Code>loading=&#123;false&#125;</Code> to show
          the children.
        </P>
        <CodeBlock>{`
<Spinner loading={isSaving}>
  <Text>Saved</Text>
</Spinner>
`}</CodeBlock>
        <Demo>
          <Spinner>
            <Text>Saved</Text>
          </Spinner>
          <Spinner loading={false}>
            <Text>Saved</Text>
          </Spinner>
          <Button variant="soft" disabled>
            <Spinner /> Saving
          </Button>
        </Demo>
      </Section>
    </DocsPage>
  );
}
