import type { Metadata } from 'next';
import { Code, Flex, Kbd, kbdVariants, Text } from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Kbd' };

const toc = [
  { id: 'variant', title: 'Variant' },
  { id: 'in-text', title: 'In text' },
] as const;

export default function KbdPage() {
  return (
    <DocsPage
      title="Kbd"
      description="A keyboard key or shortcut. Without a size it scales with the surrounding text."
      toc={toc}
    >
      <Section {...toc[0]}>
        <P>
          <Code>variant</Code> is <Code>classic</Code> (the default) or <Code>soft</Code>.
        </P>
        <CodeBlock>{`
import { Kbd } from '@vladimirmysko/stomme';

<Kbd>⌘K</Kbd>
`}</CodeBlock>
        <Demo>
          {kbdVariants.map((variant) => (
            <Flex key={variant} gap="1">
              <Kbd variant={variant}>⌘</Kbd>
              <Kbd variant={variant}>Shift</Kbd>
              <Kbd variant={variant}>K</Kbd>
            </Flex>
          ))}
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <Demo>
          <Text size="2">
            Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to search
          </Text>
          <Text size="4">
            Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to search
          </Text>
        </Demo>
      </Section>
    </DocsPage>
  );
}
