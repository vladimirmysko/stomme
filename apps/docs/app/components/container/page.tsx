import type { Metadata } from 'next';
import { Code, Container, containerSizes, Flex } from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';
import { Outline, Tile } from '../../_components/examples';

export const metadata: Metadata = { title: 'Container' };

const toc = [
  { id: 'size', title: 'Size' },
  { id: 'align', title: 'Align' },
] as const;

const widths = { '1': '448px', '2': '688px', '3': '880px', '4': '1136px' } as const;

export default function ContainerPage() {
  return (
    <DocsPage
      title="Container"
      description="Centres its content and caps its width at one of four sizes. Layout props apply to the outer element, which fills the available width."
      toc={toc}
    >
      <Section {...toc[0]}>
        <P>
          <Code>size</Code> is <Code>&quot;1&quot;</Code> to <Code>&quot;4&quot;</Code>, the
          default: 448px, 688px, 880px or 1136px.
        </P>
        <CodeBlock>{`
import { Container } from '@vladimirmysko/stomme';

<Container size="2" px="5">…</Container>
`}</CodeBlock>
        <Demo layout="stretch">
          <Flex direction="column" gap="3">
            {containerSizes.map((size) => (
              <Container key={size} size={size}>
                <Tile>
                  size {size}, {widths[size]} at most
                </Tile>
              </Container>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>align</Code> puts the content on the <Code>left</Code>, in the <Code>center</Code>{' '}
          (the default) or on the <Code>right</Code> when the Container is wider than its size.
        </P>
        <CodeBlock>{`<Container size="1" align="left">`}</CodeBlock>
        <Demo layout="stretch">
          <Outline>
            <Container size="1" align="left">
              <Tile>448px at most, on the left</Tile>
            </Container>
          </Outline>
        </Demo>
      </Section>
    </DocsPage>
  );
}
