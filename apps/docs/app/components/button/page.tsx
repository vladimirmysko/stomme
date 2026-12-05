import type { Metadata } from 'next';
import { Fragment } from 'react';
import {
  Box,
  Button,
  buttonSizes,
  buttonVariants,
  Code,
  Flex,
  Grid,
  IconButton,
  Strong,
  Text,
  themeRadii,
} from '@vladimirmysko/stomme';
import {
  ArrowRightIcon,
  BookmarkIcon,
  ChevronRightIcon,
  Cross2Icon,
  Pencil1Icon,
  PlusIcon,
} from '@vladimirmysko/stomme/icons';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';
import { exampleStyles, Label } from '../../_components/examples';
import { LoadingButton } from '../../_components/loading-button';

export const metadata: Metadata = { title: 'Button' };

const toc = [
  { id: 'usage-guidelines', title: 'Usage guidelines' },
  { id: 'variant', title: 'Variant' },
  { id: 'size-and-radius', title: 'Size and radius' },
  { id: 'colour', title: 'Colour' },
  { id: 'disabled', title: 'Disabled' },
  { id: 'loading', title: 'Loading' },
  { id: 'ghost-alignment', title: 'Ghost alignment' },
  { id: 'icon-alignment', title: 'Icon alignment' },
] as const;

export default function ButtonPage() {
  return (
    <DocsPage
      title="Button"
      description="A button with a label, and optionally icons beside it. Built on Base UI's Button."
      toc={toc}
    >
      <Demo>
        <Button>
          <BookmarkIcon /> Bookmark
        </Button>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { Button } from '@vladimirmysko/stomme';

<Button />
`}</CodeBlock>

      <Section {...toc[0]}>
        <P>
          <Strong>Submit buttons:</Strong> Button renders a <Code>button</Code> with{' '}
          <Code>type=&quot;button&quot;</Code>. Pass <Code>type=&quot;submit&quot;</Code> for it to
          submit a form.
        </P>
        <P>
          <Strong>Other elements:</Strong> render another element with{' '}
          <Code>render=&#123;&lt;div /&gt;&#125;</Code> and{' '}
          <Code>nativeButton=&#123;false&#125;</Code>. Use a <Code>Link</Code> for navigation, not a
          Button.
        </P>
      </Section>

      <Section {...toc[1]}>
        <P>
          Six variants, from the most to the least prominent. <Code>highContrast</Code> darkens
          each.
        </P>
        <CodeBlock>{`<Button variant="soft">Bookmark</Button>`}</CodeBlock>
        <Demo>
          <Flex direction="column" gap="3">
            <Flex gap="3" align="center" wrap="wrap">
              {buttonVariants.map((variant) => (
                <Button key={variant} variant={variant}>
                  <BookmarkIcon /> {variant}
                </Button>
              ))}
            </Flex>
            <Flex gap="3" align="center" wrap="wrap">
              {buttonVariants.map((variant) => (
                <Button key={variant} variant={variant} highContrast>
                  <BookmarkIcon /> {variant}
                </Button>
              ))}
            </Flex>
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>
          <Code>size</Code> is <Code>&quot;1&quot;</Code> to <Code>&quot;4&quot;</Code>; icons grow
          with it. <Code>radius</Code> overrides the Theme&apos;s. Both can be responsive:{' '}
          <Code>size=&#123;&#123; initial: &apos;1&apos;, md: &apos;3&apos; &#125;&#125;</Code>.
        </P>
        <Demo layout="stretch">
          <Box overflowX="auto">
            <Grid columns="64px repeat(5, max-content)" gapX="4" gapY="3" align="center">
              <span />
              {themeRadii.map((radius) => (
                <Label key={radius}>{radius}</Label>
              ))}
              {buttonSizes.map((size) => (
                <Fragment key={size}>
                  <Label>Size {size}</Label>
                  {themeRadii.map((radius) => (
                    <Box key={radius}>
                      <Button size={size} radius={radius}>
                        Next <ArrowRightIcon />
                      </Button>
                    </Box>
                  ))}
                </Fragment>
              ))}
            </Grid>
          </Box>
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <P>
          <Code>color</Code> takes any accent colour, whatever the Theme&apos;s.
        </P>
        <Demo>
          <Button color="crimson">Crimson</Button>
          <Button color="jade" variant="soft">
            Jade
          </Button>
          <Button color="amber">Amber</Button>
          <Button color="gray" variant="surface">
            Gray
          </Button>
        </Demo>
      </Section>

      <Section {...toc[4]}>
        <Demo>
          {buttonVariants.map((variant) => (
            <Button key={variant} variant={variant} disabled>
              {variant}
            </Button>
          ))}
        </Demo>
      </Section>

      <Section {...toc[5]}>
        <P>
          <Code>loading</Code> shows a spinner in place of the label and keeps the button&apos;s
          size, so nothing moves. The last two load for two seconds when clicked; focus stays on
          them meanwhile.
        </P>
        <CodeBlock>{`<Button loading>Saving</Button>`}</CodeBlock>
        <Demo>
          <Button loading>Saving</Button>
          <Button loading variant="soft">
            Saving
          </Button>
          <LoadingButton variant="solid" />
          <LoadingButton variant="surface" />
        </Demo>
      </Section>

      <Section {...toc[6]}>
        <P>
          A <Code>ghost</Code> button lines its label up with the text around it: its hover fill
          reaches past the edge. Margin props add to that offset, so with{' '}
          <Code>mt=&quot;4&quot;</Code> a ghost button&apos;s label sits where a soft button&apos;s
          edge does.
        </P>
        <Demo layout="stretch">
          <Flex direction="column" align="start" gap="3" className={exampleStyles.outline}>
            <Text size="2">Text at the edge of the box</Text>
            <Button variant="ghost">
              <Pencil1Icon /> Ghost, size 2
            </Button>
            <Button variant="ghost" size="3">
              <Pencil1Icon /> Ghost, size 3
            </Button>
          </Flex>
          <Box mt="4" className={exampleStyles.outline}>
            <Text size="2">Text at the edge of the box</Text>
            <Flex gap="5" align="start">
              <Button variant="ghost" mt="4">
                <Pencil1Icon /> Ghost
              </Button>
              <Button variant="soft" mt="4">
                <Pencil1Icon /> Soft
              </Button>
              <IconButton variant="ghost" mt="4" aria-label="Close">
                <Cross2Icon />
              </IconButton>
            </Flex>
          </Box>
        </Demo>
      </Section>

      <Section {...toc[7]}>
        <P>
          An icon&apos;s frame is wider than its drawing. A Stomme icon at the start or end of a
          Button is pulled into the padding by the empty space on that side, which each icon knows
          from its drawing, so the padding is measured to what you see. A chevron leaves a lot of
          room; a gear almost none. Icons with their own <Code>width</Code> or <Code>height</Code>,
          and SVGs from other sets, keep their frame.
        </P>
        <Demo>
          <Button variant="soft">
            <PlusIcon /> Add
          </Button>
          <Button variant="soft">
            Next <ChevronRightIcon />
          </Button>
          <Button variant="surface" size="3">
            <Pencil1Icon /> Edit <ChevronRightIcon />
          </Button>
        </Demo>
      </Section>
    </DocsPage>
  );
}
