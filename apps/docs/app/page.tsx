import NextLink from 'next/link';
import { Button, Code, Flex, Link } from '@vladimirmysko/stomme';
import { ArrowRightIcon } from '@vladimirmysko/stomme/icons';

import { CodeBlock, Demo, DocsPage, P, Section } from './_components/docs-page';
import { InstallCommand } from './_components/install-command';

const toc = [
  { id: 'install', title: 'Install' },
  { id: 'import-the-styles', title: 'Import the styles' },
  { id: 'add-a-theme', title: 'Add a Theme' },
  { id: 'use-the-components', title: 'Use the components' },
  { id: 'server-components', title: 'Server components' },
] as const;

export default function QuickStart() {
  return (
    <DocsPage
      title="Quick start"
      description="Stomme is a themeable design system built on Base UI and Radix Colors. Install it, wrap your app in a Theme and start composing."
      toc={toc}
    >
      <Section {...toc[0]}>
        <P>Stomme ships its components, design tokens and CSS together in one package.</P>
        <InstallCommand packages="@vladimirmysko/stomme" />
      </Section>

      <Section {...toc[1]}>
        <P>
          Import the stylesheet once, at the root of your app. It holds the tokens, the component
          styles and the layout utilities, each in its own cascade layer, so your own CSS wins
          without fighting specificity.
        </P>
        <CodeBlock title="app/layout.tsx">{`import '@vladimirmysko/stomme/styles.css';`}</CodeBlock>
      </Section>

      <Section {...toc[2]}>
        <P>
          A <Code>Theme</Code> sets the design tokens for everything inside it. Wrap the whole app
          in one and pick an accent colour; the gray that suits it comes along. See{' '}
          <Link render={<NextLink href="/theming" />}>Theming</Link> for every option.
        </P>
        <CodeBlock title="app/layout.tsx">{`
import { Theme } from '@vladimirmysko/stomme';
import '@vladimirmysko/stomme/styles.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Theme accentColor="blue">{children}</Theme>
      </body>
    </html>
  );
}
`}</CodeBlock>
      </Section>

      <Section {...toc[3]}>
        <P>Components come from the package root; icons from their own entry point.</P>
        <CodeBlock title="page.tsx">{`
import { Button, Flex } from '@vladimirmysko/stomme';
import { ArrowRightIcon } from '@vladimirmysko/stomme/icons';

export default function Page() {
  return (
    <Flex gap="3">
      <Button variant="soft">Cancel</Button>
      <Button>
        Continue <ArrowRightIcon />
      </Button>
    </Flex>
  );
}
`}</CodeBlock>
        <Demo>
          <Flex gap="3">
            <Button variant="soft">Cancel</Button>
            <Button>
              Continue <ArrowRightIcon />
            </Button>
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[4]}>
        <P>
          The layout and typography components (<Code>Box</Code>, <Code>Flex</Code>,{' '}
          <Code>Grid</Code>, <Code>Text</Code>, <Code>Heading</Code> and the rest) render on the
          server: their props become classes, so they need no <Code>&apos;use client&apos;</Code>.
          Interactive components such as <Code>Button</Code> and <Code>Field</Code> are client
          components built on Base UI.
        </P>
        <P>
          Every component takes a <Code>render</Code> prop to swap the element it renders, the way
          Base UI does: <Code>&lt;Text render=&#123;&lt;p /&gt;&#125;&gt;</Code> is a paragraph, and{' '}
          <Code>&lt;Link render=&#123;&lt;NextLink href=&quot;/&quot; /&gt;&#125;&gt;</Code>{' '}
          navigates on the client.
        </P>
      </Section>
    </DocsPage>
  );
}
