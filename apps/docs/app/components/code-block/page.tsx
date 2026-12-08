import type { Metadata } from 'next';
import { Code, CodeBlock, codeBlockSizes, codeBlockVariants, Flex } from '@vladimirmysko/stomme';

import {
  CodeBlock as DocsCodeBlock,
  Demo,
  DocsPage,
  P,
  Section,
  SubHeading,
} from '../../_components/docs-page';
import { HighlightedCode } from '../../_components/highlighted-code';
import { InstallCommand } from '../../_components/install-command';

export const metadata: Metadata = { title: 'Code Block' };

const toc = [
  { id: 'size', title: 'Size' },
  { id: 'variant', title: 'Variant' },
  { id: 'copy-button', title: 'Copy button' },
  { id: 'tabs', title: 'Tabs' },
  { id: 'line-numbers', title: 'Line numbers' },
  { id: 'highlighted-lines', title: 'Highlighted lines' },
  { id: 'long-code', title: 'Long code' },
  { id: 'syntax-highlighting', title: 'Syntax highlighting' },
  { id: 'accessibility', title: 'Accessibility' },
] as const;

const greet = `function greet(name: string) {
  return \`Hello, \${name}!\`;
}`;

const button = `import { Button } from '@vladimirmysko/stomme';

export function Save() {
  return <Button>Save</Button>;
}`;

const long = `export const config = { matcher: ['/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)'] };`;

export default function CodeBlockPage() {
  return (
    <DocsPage
      title="Code Block"
      description="A block of code with an optional title, tabs and a copy button. Bring your own highlighter."
      toc={toc}
    >
      <Demo layout="stretch">
        <CodeBlock.Root>
          <CodeBlock.Header>
            <CodeBlock.Title>save.tsx</CodeBlock.Title>
            <CodeBlock.CopyButton />
          </CodeBlock.Header>
          <HighlightedCode code={button} lang="tsx" />
        </CodeBlock.Root>
      </Demo>
      <DocsCodeBlock title="Anatomy">{`
import { CodeBlock } from '@vladimirmysko/stomme';

<CodeBlock.Root>
  <CodeBlock.Header>
    <CodeBlock.Title>save.tsx</CodeBlock.Title>
    <CodeBlock.CopyButton />
  </CodeBlock.Header>
  <CodeBlock.Content>{code}</CodeBlock.Content>
</CodeBlock.Root>
`}</DocsCodeBlock>
      <P>
        <Code>CodeBlock.Root</Code> is a <Code>figure</Code> and <Code>CodeBlock.Title</Code> its{' '}
        <Code>figcaption</Code>, so the title names the code for assistive technology.{' '}
        <Code>CodeBlock.Header</Code> is a bar for the title and controls, and{' '}
        <Code>CodeBlock.Content</Code> a <Code>pre</Code> that scrolls. Every part but the copy
        button runs on the server.
      </P>
      <P>
        Stomme doesn&apos;t highlight code: highlighters are large and every app picks its own.
        Content takes a plain string, or the <Code>code</Code> element a highlighter such as Shiki
        renders, and styles what they share. See{' '}
        <a href="#syntax-highlighting">Syntax highlighting</a>.
      </P>

      <Section {...toc[0]}>
        <P>
          Three sizes. <Code>size</Code> is responsive; <Code>2</Code> by default. It sets the type
          size, the padding, the header&apos;s height and the radius.
        </P>
        <Demo layout="stretch">
          <Flex direction="column" gap="4">
            {codeBlockSizes.map((size) => (
              <CodeBlock.Root key={size} size={size}>
                <CodeBlock.Header>
                  <CodeBlock.Title>Size {size}</CodeBlock.Title>
                  <CodeBlock.CopyButton />
                </CodeBlock.Header>
                <CodeBlock.Content>{greet}</CodeBlock.Content>
              </CodeBlock.Root>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>surface</Code> (the default), <Code>soft</Code> or <Code>outline</Code>, in the
          Theme&apos;s gray.
        </P>
        <Demo layout="stretch">
          <Flex direction="column" gap="4">
            {codeBlockVariants.map((variant) => (
              <CodeBlock.Root key={variant} variant={variant}>
                <CodeBlock.Header>
                  <CodeBlock.Title>{variant}</CodeBlock.Title>
                </CodeBlock.Header>
                <CodeBlock.Content>{greet}</CodeBlock.Content>
              </CodeBlock.Root>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>
          <Code>CodeBlock.CopyButton</Code> copies the text of the Content beside it, without line
          numbers, shows a check mark for two seconds and announces &ldquo;Copied&rdquo; through a
          polite live region. Put it in the header, or straight in the root to float it in the
          corner of the code. It is a gray ghost <Code>IconButton</Code> and takes its props.
        </P>
        <Demo layout="stretch">
          <CodeBlock.Root>
            <CodeBlock.CopyButton />
            <CodeBlock.Content>bun add @vladimirmysko/stomme</CodeBlock.Content>
          </CodeBlock.Root>
        </Demo>
        <DocsCodeBlock>{`
<CodeBlock.Root>
  <CodeBlock.CopyButton />
  <CodeBlock.Content>bun add @vladimirmysko/stomme</CodeBlock.Content>
</CodeBlock.Root>
`}</DocsCodeBlock>
        <P>
          Pass <Code>code</Code> to copy something else, such as a diff without its removed lines;{' '}
          <Code>aria-label</Code> and <Code>copiedLabel</Code> to translate it; <Code>onCopy</Code>{' '}
          to know when it worked.
        </P>
      </Section>

      <Section {...toc[3]}>
        <P>
          Tabs switch between versions of the same code, such as the command for each package
          manager. <Code>CodeBlock.Tabs</Code>, <Code>TabList</Code>, <Code>Tab</Code> and{' '}
          <Code>TabPanel</Code> are Base UI&apos;s Tabs: arrow keys move between the tabs, and only
          the active panel is mounted. Give <Code>CodeBlock.Tabs</Code> a <Code>defaultValue</Code>,
          so the server renders that panel. The copy button copies the active one.
        </P>
        <P>
          Blocks with the same <Code>syncKey</Code> switch together, and the choice is remembered in
          local storage, so a reader who picks pnpm once sees pnpm everywhere. Try it here and on
          the Quick start page.
        </P>
        <Demo layout="stretch">
          <Flex direction="column" gap="4" width="100%">
            <InstallCommand packages="@vladimirmysko/stomme" className="" />
            <InstallCommand packages="shiki hast-util-to-jsx-runtime" className="" />
          </Flex>
        </Demo>
        <DocsCodeBlock>{`
<CodeBlock.Root>
  <CodeBlock.Tabs defaultValue="npm" syncKey="package-manager">
    <CodeBlock.Header>
      <CodeBlock.TabList aria-label="Package manager">
        <CodeBlock.Tab value="npm">npm</CodeBlock.Tab>
        <CodeBlock.Tab value="pnpm">pnpm</CodeBlock.Tab>
        <CodeBlock.Tab value="bun">bun</CodeBlock.Tab>
      </CodeBlock.TabList>
      <CodeBlock.CopyButton />
    </CodeBlock.Header>
    <CodeBlock.TabPanel value="npm">
      <CodeBlock.Content>npm install @vladimirmysko/stomme</CodeBlock.Content>
    </CodeBlock.TabPanel>
    <CodeBlock.TabPanel value="pnpm">
      <CodeBlock.Content>pnpm add @vladimirmysko/stomme</CodeBlock.Content>
    </CodeBlock.TabPanel>
    <CodeBlock.TabPanel value="bun">
      <CodeBlock.Content>bun add @vladimirmysko/stomme</CodeBlock.Content>
    </CodeBlock.TabPanel>
  </CodeBlock.Tabs>
</CodeBlock.Root>
`}</DocsCodeBlock>
        <P>
          Tabs can hold files too, such as a component and its stylesheet; a Tab&apos;s text names
          its panel.
        </P>
      </Section>

      <Section {...toc[4]}>
        <P>
          <Code>lineNumbers</Code> numbers the lines with a CSS counter, so the numbers can&apos;t
          be selected or copied.
        </P>
        <Demo layout="stretch">
          <CodeBlock.Root>
            <HighlightedCode code={button} lang="tsx" lineNumbers />
          </CodeBlock.Root>
        </Demo>
      </Section>

      <Section {...toc[5]}>
        <P>
          For a string, <Code>highlightLines</Code> takes the lines to highlight, counted from 1, in
          the accent colour. Highlighted code marks lines itself: Stomme styles Shiki&apos;s{' '}
          <Code>highlighted</Code>, <Code>highlighted-word</Code> and <Code>diff add</Code> /{' '}
          <Code>diff remove</Code> classes, and rehype-pretty-code&apos;s{' '}
          <Code>data-highlighted-line</Code> and <Code>data-highlighted-chars</Code>.
        </P>
        <Demo layout="stretch">
          <CodeBlock.Root>
            <CodeBlock.Content lineNumbers highlightLines={[4]}>
              {button}
            </CodeBlock.Content>
          </CodeBlock.Root>
        </Demo>
        <DocsCodeBlock>{`
<CodeBlock.Content lineNumbers highlightLines={[4]}>
  {code}
</CodeBlock.Content>
`}</DocsCodeBlock>
      </Section>

      <Section {...toc[6]}>
        <P>
          Long lines scroll sideways; <Code>wrap</Code> wraps them instead. Give Content a{' '}
          <Code>maxHeight</Code> in <Code>style</Code> to scroll tall code too.
        </P>
        <SubHeading>Scrolling</SubHeading>
        <Demo layout="stretch">
          <CodeBlock.Root>
            <CodeBlock.Content>{long}</CodeBlock.Content>
          </CodeBlock.Root>
        </Demo>
        <SubHeading>Wrapping</SubHeading>
        <Demo layout="stretch">
          <CodeBlock.Root>
            <CodeBlock.Content wrap>{long}</CodeBlock.Content>
          </CodeBlock.Root>
        </Demo>
      </Section>

      <Section {...toc[7]}>
        <P>
          Highlight on the server, so the highlighter never reaches the browser. With Shiki, render
          its HTML tree to React and let its <Code>pre</Code> become <Code>CodeBlock.Content</Code>.
          Use two themes with <Code>defaultColor: false</Code>: Shiki then gives each token a{' '}
          <Code>--shiki-light</Code> and a <Code>--shiki-dark</Code> colour, and Stomme picks the
          one for the nearest <Code>.light</Code> or <Code>.dark</Code>, nested Themes included.
          Shiki&apos;s backgrounds are left out; the block keeps its variant&apos;s.
        </P>
        <DocsCodeBlock title="highlighted-code.tsx">{`
import { CodeBlock } from '@vladimirmysko/stomme';
import { toJsxRuntime } from 'hast-util-to-jsx-runtime';
import { Fragment, jsx, jsxs } from 'react/jsx-runtime';
import { codeToHast, type BundledLanguage } from 'shiki';

export async function HighlightedCode({ code, lang }: { code: string; lang: BundledLanguage }) {
  const tree = await codeToHast(code, {
    lang,
    themes: { light: 'github-light', dark: 'github-dark' },
    defaultColor: false,
  });
  return toJsxRuntime(tree, {
    Fragment,
    jsx,
    jsxs,
    components: { pre: ({ node, ...props }) => <CodeBlock.Content {...props} /> },
  });
}
`}</DocsCodeBlock>
        <DocsCodeBlock>{`
<CodeBlock.Root>
  <HighlightedCode code={code} lang="tsx" />
</CodeBlock.Root>
`}</DocsCodeBlock>
        <P>
          Every code block on this site is built this way. Shiki&apos;s transformers, such as{' '}
          <Code>transformerNotationHighlight</Code> and <Code>transformerNotationDiff</Code>, add
          the classes Stomme styles.
        </P>
      </Section>

      <Section {...toc[8]}>
        <P>
          Content is in the tab order, so keyboard users can reach it and scroll code that
          overflows, as WCAG asks of a scrolling region. Pass <Code>tabIndex={'{-1}'}</Code> to take
          short code that never scrolls out of it. A title names the figure; give a block without
          one an <Code>aria-label</Code> on the root if the code around it doesn&apos;t say what it
          is.
        </P>
      </Section>
    </DocsPage>
  );
}
