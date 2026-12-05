import type { Metadata } from 'next';
import { Box, Code, Grid } from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';
import { Tile } from '../../_components/examples';

export const metadata: Metadata = { title: 'Grid' };

const toc = [
  { id: 'columns', title: 'Columns' },
  { id: 'track-sizes', title: 'Track sizes' },
  { id: 'areas', title: 'Areas' },
] as const;

export default function GridPage() {
  return (
    <DocsPage
      title="Grid"
      description="A CSS grid container. Columns and rows take a track count or any grid-template value."
      toc={toc}
    >
      <Section {...toc[0]}>
        <P>
          <Code>columns=&quot;3&quot;</Code> is three equal columns. Make it responsive to change
          the count with the viewport.
        </P>
        <CodeBlock>{`
import { Grid } from '@vladimirmysko/stomme';

<Grid columns={{ initial: '1', sm: '2', md: '4' }} gap="3">…</Grid>
`}</CodeBlock>
        <Demo layout="stretch">
          <Grid columns={{ initial: '1', sm: '2', md: '4' }} gap="3">
            {['1', '2', '3', '4'].map((n) => (
              <Tile key={n}>{n}</Tile>
            ))}
          </Grid>
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          Anything that isn&apos;t a count is used as <Code>grid-template-columns</Code> as it is.
        </P>
        <CodeBlock>{`<Grid columns="160px 1fr" gap="3">`}</CodeBlock>
        <Demo layout="stretch">
          <Grid columns="160px 1fr" gap="3">
            <Tile>160px</Tile>
            <Tile>1fr</Tile>
          </Grid>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>
          Name areas with <Code>areas</Code> and place children in them with Box&apos;s{' '}
          <Code>gridArea</Code>. Here the sidebar is hidden below <Code>sm</Code>.
        </P>
        <CodeBlock>{`
<Grid
  areas={{
    initial: '"header" "main" "footer"',
    sm: '"header header" "aside main" "footer footer"',
  }}
  columns={{ initial: '1', sm: '160px 1fr' }}
  gap="3"
>
  <Box gridArea="header">…</Box>
  <Box gridArea="aside" display={{ initial: 'none', sm: 'block' }}>…</Box>
  <Box gridArea="main">…</Box>
  <Box gridArea="footer">…</Box>
</Grid>
`}</CodeBlock>
        <Demo layout="stretch">
          <Grid
            areas={{
              initial: '"header" "main" "footer"',
              sm: '"header header" "aside main" "footer footer"',
            }}
            columns={{ initial: '1', sm: '160px 1fr' }}
            gap="3"
          >
            <Box gridArea="header">
              <Tile>header</Tile>
            </Box>
            <Box gridArea="aside" display={{ initial: 'none', sm: 'block' }}>
              <Tile>aside</Tile>
            </Box>
            <Box gridArea="main">
              <Tile>main</Tile>
            </Box>
            <Box gridArea="footer">
              <Tile>footer</Tile>
            </Box>
          </Grid>
        </Demo>
      </Section>
    </DocsPage>
  );
}
