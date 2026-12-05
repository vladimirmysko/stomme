import type { Metadata } from 'next';
import {
  Badge,
  Code,
  DataList,
  dataListSizes,
  Flex,
  IconButton,
  Link,
} from '@vladimirmysko/stomme';
import { CopyIcon } from '@vladimirmysko/stomme/icons';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Data List' };

const toc = [
  { id: 'orientation', title: 'Orientation' },
  { id: 'size', title: 'Size' },
  { id: 'colour', title: 'Colour' },
  { id: 'high-contrast', title: 'High contrast' },
  { id: 'alignment', title: 'Alignment' },
  { id: 'trim', title: 'Trim' },
] as const;

function Items() {
  return (
    <>
      <DataList.Item>
        <DataList.Label minWidth="88px">Name</DataList.Label>
        <DataList.Value>Mira Chen</DataList.Value>
      </DataList.Item>
      <DataList.Item>
        <DataList.Label minWidth="88px">Email</DataList.Label>
        <DataList.Value>
          <Link href="mailto:mira@example.com">mira@example.com</Link>
        </DataList.Value>
      </DataList.Item>
      <DataList.Item>
        <DataList.Label minWidth="88px">Company</DataList.Label>
        <DataList.Value>
          <Link href="https://example.com">Example</Link>
        </DataList.Value>
      </DataList.Item>
    </>
  );
}

const colors = [
  ['indigo', 'Indigo'],
  ['cyan', 'Cyan'],
  ['orange', 'Orange'],
  ['crimson', 'Crimson'],
] as const;

function ColoredList({ highContrast }: { highContrast?: boolean }) {
  return (
    <DataList.Root orientation="vertical">
      {colors.map(([color, name]) => (
        <DataList.Item key={color}>
          <DataList.Label color={color} highContrast={highContrast}>
            {name}
          </DataList.Label>
          <DataList.Value>Mira Chen</DataList.Value>
        </DataList.Item>
      ))}
    </DataList.Root>
  );
}

export default function DataListPage() {
  return (
    <DocsPage
      title="Data List"
      description="Labels and their values, such as the details of a record."
      toc={toc}
    >
      <Demo>
        <DataList.Root>
          <DataList.Item align="center">
            <DataList.Label minWidth="88px">Status</DataList.Label>
            <DataList.Value>
              <Badge color="jade" variant="soft" radius="full">
                Authorized
              </Badge>
            </DataList.Value>
          </DataList.Item>
          <DataList.Item>
            <DataList.Label minWidth="88px">ID</DataList.Label>
            <DataList.Value>
              <Flex align="center" gap="2">
                <Code variant="ghost">u_2J89JSA4GJ</Code>
                <IconButton size="1" aria-label="Copy value" color="gray" variant="ghost">
                  <CopyIcon />
                </IconButton>
              </Flex>
            </DataList.Value>
          </DataList.Item>
          <Items />
        </DataList.Root>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { DataList } from '@vladimirmysko/stomme';

<DataList.Root>
  <DataList.Item>
    <DataList.Label />
    <DataList.Value />
  </DataList.Item>
</DataList.Root>
`}</CodeBlock>
      <P>
        <Code>DataList.Root</Code> is a <Code>dl</Code>, each <Code>DataList.Item</Code> a{' '}
        <Code>div</Code> around a <Code>DataList.Label</Code> (<Code>dt</Code>) and a{' '}
        <Code>DataList.Value</Code> (<Code>dd</Code>), so assistive technology reads them as a
        description list. Base UI has no data list, so every part is built on its{' '}
        <Code>useRender</Code> and runs on the server. The root takes the margin props; a label
        takes <Code>width</Code>, <Code>minWidth</Code> and <Code>maxWidth</Code>.
      </P>

      <Section {...toc[0]}>
        <P>
          <Code>horizontal</Code> (the default) puts the labels in a column beside their values,
          lined up across rows; <Code>vertical</Code> puts each label above its value.{' '}
          <Code>orientation</Code> is responsive: this list stacks on narrow screens.
        </P>
        <Demo>
          <DataList.Root orientation={{ initial: 'vertical', sm: 'horizontal' }}>
            <Items />
          </DataList.Root>
        </Demo>
        <CodeBlock>{`
<DataList.Root orientation={{ initial: 'vertical', sm: 'horizontal' }}>
  …
</DataList.Root>
`}</CodeBlock>
      </Section>

      <Section {...toc[1]}>
        <P>
          Three sizes, for the type and the space between items. <Code>size</Code> is responsive;{' '}
          <Code>2</Code> by default.
        </P>
        <Demo>
          <Flex direction="column" gap="6">
            {dataListSizes.map((size) => (
              <DataList.Root key={size} size={size}>
                <Items />
              </DataList.Root>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>
          Labels are gray. <Code>color</Code> on a label gives it an accent colour instead.
        </P>
        <Demo>
          <ColoredList />
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <P>
          <Code>highContrast</Code> on a label darkens it, gray or coloured.
        </P>
        <Demo>
          <Flex gap="9">
            <ColoredList />
            <ColoredList highContrast />
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[4]}>
        <P>
          <Code>align</Code> on an item lines its label and value up: <Code>start</Code>,{' '}
          <Code>center</Code>, <Code>end</Code>, <Code>baseline</Code> (the default in a horizontal
          list) or <Code>stretch</Code>, responsive. In a horizontal list a value may reach a
          quarter of an em past its row, so a badge or a button beside text doesn&apos;t make the
          row taller; each alignment reaches out only where that keeps it aligned.
        </P>
        <Demo>
          <DataList.Root>
            <DataList.Item align="center">
              <DataList.Label minWidth="88px">Status</DataList.Label>
              <DataList.Value>
                <Badge color="jade" variant="soft" radius="full">
                  Authorized
                </Badge>
              </DataList.Value>
            </DataList.Item>
            <Items />
          </DataList.Root>
        </Demo>
      </Section>

      <Section {...toc[5]}>
        <P>
          <Code>trim</Code> removes the leading above the first item (<Code>start</Code>), below the
          last (<Code>end</Code>) or <Code>both</Code>, so the text lines up with the edges of what
          holds the list, as Text&apos;s <Code>trim</Code> does. It is responsive.
        </P>
        <Demo>
          <DataList.Root trim="both">
            <Items />
          </DataList.Root>
        </Demo>
      </Section>
    </DocsPage>
  );
}
