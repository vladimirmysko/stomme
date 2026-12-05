import type { Metadata } from 'next';
import { Code, Flex, Grid, Heading, textSizes } from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';
import { exampleStyles } from '../../_components/examples';

export const metadata: Metadata = { title: 'Heading' };

const toc = [
  { id: 'size-and-level', title: 'Size and level' },
  { id: 'trim', title: 'Trim' },
] as const;

export default function HeadingPage() {
  return (
    <DocsPage
      title="Heading"
      description="A bold heading: an h1 at size 6 by default. Pick the level and the size independently."
      toc={toc}
    >
      <Section {...toc[0]}>
        <P>
          Set the level with <Code>render</Code> and the look with <Code>size</Code>, so the outline
          of the page stays right whatever size a heading needs.
        </P>
        <CodeBlock>{`
import { Heading } from '@vladimirmysko/stomme';

<Heading render={<h2 />} size="4">…</Heading>
`}</CodeBlock>
        <Demo layout="stretch">
          <Flex direction="column" gap="3">
            {textSizes.map((size) => (
              <Heading key={size} render={<div />} size={size} truncate>
                {size}. The quick brown fox
              </Heading>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>trim</Code> removes the leading above the first line, below the last, or both, so
          the box meets the glyphs and padding looks even.
        </P>
        <CodeBlock>{`<Heading size="7" trim="both">`}</CodeBlock>
        <Demo layout="stretch">
          <Grid columns={{ initial: '1', sm: '2' }} gap="4">
            <Flex direction="column" gap="3" className={exampleStyles.outline}>
              <Heading render={<div />} size="7">
                Untrimmed
              </Heading>
              <Heading render={<div />} size="5">
                Leading above and below
              </Heading>
              <Heading render={<div />} size="3">
                Kept as it is
              </Heading>
            </Flex>
            <Flex direction="column" gap="3" className={exampleStyles.outline}>
              <Heading render={<div />} size="7" trim="both">
                Trimmed
              </Heading>
              <Heading render={<div />} size="5" trim="both">
                Edges meet the glyphs
              </Heading>
              <Heading render={<div />} size="3" trim="both">
                Optically even padding
              </Heading>
            </Flex>
          </Grid>
        </Demo>
      </Section>
    </DocsPage>
  );
}
