import type { Metadata } from 'next';
import NextLink from 'next/link';
import {
  Button,
  Code,
  Flex,
  Grid,
  Link,
  Strong,
  Switch,
  Text,
  Theme,
  themeRadii,
  themeScalings,
} from 'stomme';
import { ArrowLeftIcon, ArrowRightIcon } from 'stomme/icons';

import { CodeBlock, Demo, DocsPage, P, Section } from '../_components/docs-page';
import { exampleStyles, Label } from '../_components/examples';

export const metadata: Metadata = { title: 'Theming' };

const toc = [
  { id: 'accent-and-gray', title: 'Accent and gray' },
  { id: 'radius', title: 'Radius' },
  { id: 'scaling', title: 'Scaling' },
  { id: 'appearance', title: 'Appearance' },
  { id: 'nested-themes', title: 'Nested themes' },
  { id: 'direction', title: 'Direction' },
] as const;

export default function Theming() {
  return (
    <DocsPage
      title="Theming"
      description="A Theme sets the design tokens for everything inside it: colours, radius, scaling and appearance. Nest one to restyle a part of the page."
      toc={toc}
    >
      <Section {...toc[0]}>
        <P>
          <Code>accentColor</Code> picks the colour of buttons, links and focus rings.{' '}
          <Code>grayColor</Code> defaults to <Code>auto</Code>, the gray tinted to match the accent;
          set it to use another. Every scale is listed under{' '}
          <Link render={<NextLink href="/colors" />}>Colours</Link>.
        </P>
        <CodeBlock>{`<Theme accentColor="crimson" grayColor="mauve">`}</CodeBlock>
        <Demo>
          {(['blue', 'crimson', 'jade', 'amber'] as const).map((color) => (
            <Theme key={color} accentColor={color}>
              <Button>{color}</Button>
            </Theme>
          ))}
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>radius</Code> rounds the corners of every component inside the Theme. A component
          can override it with its own <Code>radius</Code> prop.
        </P>
        <Demo>
          {themeRadii.map((radius) => (
            <Theme key={radius} radius={radius}>
              <Button variant="soft">{radius}</Button>
            </Theme>
          ))}
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>
          <Code>scaling</Code> grows or shrinks spacing, type and component sizes together, from{' '}
          <Code>90%</Code> to <Code>110%</Code>.
        </P>
        <Demo>
          {themeScalings.map((scaling) => (
            <Theme key={scaling} scaling={scaling}>
              <Flex direction="column" align="center" gap="2">
                <Button variant="surface">Button</Button>
                <Label>{scaling}</Label>
              </Flex>
            </Theme>
          ))}
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <P>
          <Code>appearance</Code> is <Code>inherit</Code> by default: the Theme follows the nearest{' '}
          <Code>.light</Code> or <Code>.dark</Code> class, such as the one next-themes puts on{' '}
          <Code>&lt;html&gt;</Code>. Set it to <Code>light</Code> or <Code>dark</Code> to pin a
          Theme to one.
        </P>
        <CodeBlock title="app/layout.tsx">{`
import { ThemeProvider } from 'next-themes';

<html lang="en" suppressHydrationWarning>
  <body>
    <ThemeProvider attribute="class" disableTransitionOnChange>
      <Theme accentColor="blue">{children}</Theme>
    </ThemeProvider>
  </body>
</html>
`}</CodeBlock>
      </Section>

      <Section {...toc[4]}>
        <P>
          A nested Theme inherits every setting it doesn&apos;t override from its parent. One that
          sets its own appearance paints its own background.
        </P>
        <Demo layout="stretch">
          <Grid columns="repeat(auto-fit, minmax(240px, 1fr))" gap="4">
            <Theme appearance="dark" accentColor="crimson" className={exampleStyles.card}>
              <Strong>Always dark</Strong>
              <span className={exampleStyles.solid}>crimson 9</span>
              <Theme
                appearance="light"
                accentColor="jade"
                radius="full"
                className={exampleStyles.card}
              >
                <Strong>Light inside dark</Strong>
                <span className={exampleStyles.solid}>jade 9, full radius</span>
              </Theme>
            </Theme>
            <Theme
              appearance="light"
              accentColor="amber"
              scaling="110%"
              className={exampleStyles.card}
            >
              <Strong>Always light, 110%</Strong>
              <span className={exampleStyles.solid}>amber 9 with contrast text</span>
            </Theme>
          </Grid>
        </Demo>
      </Section>

      <Section {...toc[5]}>
        <P>
          Stomme follows the nearest <Code>dir</Code> attribute, on <Code>&lt;html&gt;</Code> or any
          element inside: Button measures an icon&apos;s optical inset from the right and Switch
          fills from the right. <Code>dir</Code> on a Theme sets the attribute and Base UI&apos;s{' '}
          <Code>DirectionProvider</Code> too, so arrow keys follow; a nested Theme inherits it. For
          a right-to-left app, set both.
        </P>
        <CodeBlock title="app/layout.tsx">{`
<html lang="ar" dir="rtl">
  <body>
    <Theme dir="rtl">{children}</Theme>
  </body>
</html>
`}</CodeBlock>
        <Demo>
          {(['ltr', 'rtl'] as const).map((dir) => (
            <Theme key={dir} dir={dir}>
              <Flex align="center" gap="3">
                <Button variant="soft">
                  {dir === 'ltr' ? <ArrowLeftIcon /> : <ArrowRightIcon />}
                  {dir === 'ltr' ? 'Back' : 'رجوع'}
                </Button>
                <Text render={<label />} size="2">
                  <Flex render={<span />} gap="2">
                    <Switch defaultChecked />
                    {dir === 'ltr' ? 'Sync' : 'مزامنة'}
                  </Flex>
                </Text>
              </Flex>
            </Theme>
          ))}
        </Demo>
      </Section>
    </DocsPage>
  );
}
