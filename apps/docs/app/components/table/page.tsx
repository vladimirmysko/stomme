import type { Metadata } from 'next';
import { Code, Flex, Table, tableSizes, Text } from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Table' };

const toc = [
  { id: 'size', title: 'Size' },
  { id: 'variant', title: 'Variant' },
  { id: 'row-headers', title: 'Row headers' },
  { id: 'alignment', title: 'Alignment' },
  { id: 'column-widths', title: 'Column widths' },
  { id: 'cell-padding', title: 'Cell padding' },
  { id: 'scrolling', title: 'Scrolling' },
] as const;

const people = [
  { name: 'Danilo Sousa', email: 'danilo@example.com', group: 'Developer' },
  { name: 'Zahra Ambessa', email: 'zahra@example.com', group: 'Admin' },
  { name: 'Jasper Eriksson', email: 'jasper@example.com', group: 'Developer' },
];

/** The examples' table of people, with the root's props. */
function People(props: Table.RootProps) {
  return (
    <Table.Root {...props}>
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeaderCell>Full name</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell>Email</Table.ColumnHeaderCell>
          <Table.ColumnHeaderCell>Group</Table.ColumnHeaderCell>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {people.map((person) => (
          <Table.Row key={person.email}>
            <Table.RowHeaderCell>{person.name}</Table.RowHeaderCell>
            <Table.Cell>{person.email}</Table.Cell>
            <Table.Cell>{person.group}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
}

export default function TablePage() {
  return (
    <DocsPage
      title="Table"
      description="Semantic table markup in Radix Themes' look. A wide table scrolls sideways in Base UI's ScrollArea."
      toc={toc}
    >
      <Demo layout="stretch">
        <People aria-label="People" />
      </Demo>
      <CodeBlock title="Anatomy">{`
import { Table } from '@vladimirmysko/stomme';

<Table.Root>
  <Table.Header>
    <Table.Row>
      <Table.ColumnHeaderCell />
    </Table.Row>
  </Table.Header>
  <Table.Body>
    <Table.Row>
      <Table.RowHeaderCell />
      <Table.Cell />
    </Table.Row>
  </Table.Body>
</Table.Root>
`}</CodeBlock>
      <P>
        Every part renders its HTML element (<Code>thead</Code>, <Code>tr</Code>, <Code>td</Code>,
        …) and takes <Code>render</Code> to change it. Only <Code>Table.Root</Code> is a client
        component; the parts inside it render on the server. Name the table with{' '}
        <Code>aria-label</Code> or <Code>aria-labelledby</Code> on the root: they go to the{' '}
        <Code>table</Code>, not to its frame.
      </P>

      <Section {...toc[0]}>
        <P>
          <Code>size</Code> (<Code>&quot;1&quot;</Code> to <Code>&quot;3&quot;</Code>, which can be
          responsive) sets the cell padding, the row height and the type size. It is{' '}
          <Code>&quot;2&quot;</Code> unless set.
        </P>
        <Demo layout="stretch">
          <Flex direction="column" gap="5">
            {tableSizes.map((size) => (
              <People key={size} size={size} aria-label={`People, size ${size}`} />
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>ghost</Code>, the default, draws rules between rows only and sits flush with the
          content around it. <Code>surface</Code> puts the table on a panel in a frame, with the
          header filled.
        </P>
        <CodeBlock>{`<Table.Root variant="surface">…</Table.Root>`}</CodeBlock>
        <Demo layout="stretch">
          <People variant="surface" aria-label="People on a surface" />
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>
          <Code>Table.RowHeaderCell</Code> is a <Code>th</Code> with{' '}
          <Code>scope=&quot;row&quot;</Code> in the regular weight: it names its row for screen
          readers without looking like a column header. <Code>Table.ColumnHeaderCell</Code> is a
          bold <Code>th</Code> with <Code>scope=&quot;col&quot;</Code>; pass <Code>scope</Code> to
          change either.
        </P>
      </Section>

      <Section {...toc[3]}>
        <P>
          <Code>justify</Code> on a cell (<Code>start</Code>, <Code>center</Code>, <Code>end</Code>)
          aligns its content across, and <Code>align</Code> on a row (<Code>start</Code>,{' '}
          <Code>center</Code>, <Code>end</Code>, <Code>baseline</Code>) aligns its cells down. Both
          can be responsive. <Code>start</Code> and <Code>end</Code> follow the writing direction.
        </P>
        <CodeBlock>{`
<Table.Row align="center">
  <Table.RowHeaderCell>Starter</Table.RowHeaderCell>
  <Table.Cell justify="end">$9</Table.Cell>
</Table.Row>
`}</CodeBlock>
        <Demo layout="stretch">
          <Table.Root variant="surface" aria-label="Plans">
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeaderCell>Plan</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell justify="center">Seats</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell justify="end">Price</Table.ColumnHeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              <Table.Row align="center">
                <Table.RowHeaderCell>
                  <Text render={<div />} weight="medium">
                    Starter
                  </Text>
                  <Text render={<div />} color="gray">
                    For trying things out
                  </Text>
                </Table.RowHeaderCell>
                <Table.Cell justify="center">1</Table.Cell>
                <Table.Cell justify="end">$9</Table.Cell>
              </Table.Row>
              <Table.Row align="center">
                <Table.RowHeaderCell>
                  <Text render={<div />} weight="medium">
                    Team
                  </Text>
                  <Text render={<div />} color="gray">
                    For small teams
                  </Text>
                </Table.RowHeaderCell>
                <Table.Cell justify="center">10</Table.Cell>
                <Table.Cell justify="end">$49</Table.Cell>
              </Table.Row>
            </Table.Body>
          </Table.Root>
        </Demo>
      </Section>

      <Section {...toc[4]}>
        <P>
          Cells take <Code>width</Code>, <Code>minWidth</Code> and <Code>maxWidth</Code>.{' '}
          <Code>layout=&quot;fixed&quot;</Code> on the root sizes the columns from the first row
          alone, so long content wraps instead of widening its column.
        </P>
        <CodeBlock>{`
<Table.Root layout="fixed">
  <Table.Header>
    <Table.Row>
      <Table.ColumnHeaderCell width="40%">Full name</Table.ColumnHeaderCell>
      …
`}</CodeBlock>
        <Demo layout="stretch">
          <Table.Root layout="fixed" aria-label="People with fixed columns">
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeaderCell width="40%">Full name</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell>Email</Table.ColumnHeaderCell>
                <Table.ColumnHeaderCell width="120px">Group</Table.ColumnHeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {people.map((person) => (
                <Table.Row key={person.email}>
                  <Table.RowHeaderCell>{person.name}</Table.RowHeaderCell>
                  <Table.Cell>{person.email}</Table.Cell>
                  <Table.Cell>{person.group}</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Demo>
      </Section>

      <Section {...toc[5]}>
        <P>
          <Code>trim</Code> on the root drops the padding before the first column (
          <Code>start</Code>), after the last (<Code>end</Code>) or <Code>both</Code>, so a ghost
          table&apos;s text lines up with the text around it. It can be responsive, and{' '}
          <Code>normal</Code> brings the padding back at a breakpoint.
        </P>
        <CodeBlock>{`<Table.Root trim="both">…</Table.Root>`}</CodeBlock>
        <Demo layout="stretch">
          <Flex direction="column" gap="3">
            <Text render={<p />} size="2" color="gray">
              The table&apos;s columns line up with this paragraph.
            </Text>
            <People trim="both" aria-label="People without edge padding" />
          </Flex>
        </Demo>
        <P>
          Any single cell takes the padding props (<Code>p</Code>, <Code>px</Code>, <Code>pl</Code>,
          …), which replace the table&apos;s padding on their side and win over <Code>trim</Code>.
          For an edge padding other than zero, set <Code>--table-cell-padding-start</Code> or{' '}
          <Code>--table-cell-padding-end</Code> on the root from your CSS.
        </P>
        <CodeBlock>{`
/* In your CSS */
.people-table {
  --table-cell-padding-start: 4px;
}

<Table.Root className="people-table">…</Table.Root>

<Table.Cell pl="0" pr="5">…</Table.Cell>
`}</CodeBlock>
      </Section>

      <Section {...toc[6]}>
        <P>
          A table wider than its container scrolls sideways inside its frame, with a thin scrollbar
          that shows while the pointer is over it. When it can scroll, the frame takes the keyboard
          focus, so the arrow keys scroll it too.
        </P>
        <Demo layout="stretch">
          <Table.Root variant="surface" aria-label="Deployments">
            <Table.Header>
              <Table.Row>
                {[
                  'Deployment',
                  'Environment',
                  'Branch',
                  'Commit',
                  'Author',
                  'Duration',
                  'Status',
                ].map((column) => (
                  <Table.ColumnHeaderCell key={column} minWidth="140px">
                    {column}
                  </Table.ColumnHeaderCell>
                ))}
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {['a1f3c9e', '7b20d44', 'e95f012'].map((commit, index) => (
                <Table.Row key={commit}>
                  <Table.RowHeaderCell>#{1042 - index}</Table.RowHeaderCell>
                  <Table.Cell>{index === 0 ? 'Production' : 'Preview'}</Table.Cell>
                  <Table.Cell>{index === 0 ? 'main' : `feature/table-${index}`}</Table.Cell>
                  <Table.Cell>
                    <Code variant="ghost">{commit}</Code>
                  </Table.Cell>
                  <Table.Cell>{people[index]?.name}</Table.Cell>
                  <Table.Cell>{40 + index * 7}s</Table.Cell>
                  <Table.Cell>Ready</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </Demo>
      </Section>
    </DocsPage>
  );
}
