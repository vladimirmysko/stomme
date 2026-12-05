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
  Cross2Icon,
  GearIcon,
  HeartIcon,
  MagnifyingGlassIcon,
} from '@vladimirmysko/stomme/icons';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';
import { exampleStyles, Label } from '../../_components/examples';

export const metadata: Metadata = { title: 'Icon Button' };

const toc = [
  { id: 'usage-guidelines', title: 'Usage guidelines' },
  { id: 'variant', title: 'Variant' },
  { id: 'size', title: 'Size' },
  { id: 'radius-and-colour', title: 'Radius and colour' },
  { id: 'disabled-and-loading', title: 'Disabled and loading' },
  { id: 'ghost-alignment', title: 'Ghost alignment' },
] as const;

export default function IconButtonPage() {
  return (
    <DocsPage
      title="Icon Button"
      description="A square button holding a single icon, with Button's variants, sizes and states."
      toc={toc}
    >
      <Demo>
        <IconButton aria-label="Bookmark">
          <BookmarkIcon />
        </IconButton>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { IconButton } from '@vladimirmysko/stomme';
import { BookmarkIcon } from '@vladimirmysko/stomme/icons';

<IconButton aria-label="Bookmark">
  <BookmarkIcon />
</IconButton>
`}</CodeBlock>

      <Section {...toc[0]}>
        <P>
          <Strong>Name it:</Strong> an icon button has no visible label, so give it one for screen
          readers with <Code>aria-label</Code>, <Code>aria-labelledby</Code>, or an icon with an{' '}
          <Code>aria-label</Code>.
        </P>
      </Section>

      <Section {...toc[1]}>
        <P>
          The same six variants as Button, each with <Code>highContrast</Code>.
        </P>
        <Demo>
          <Flex direction="column" gap="3">
            <Flex gap="3" align="center" wrap="wrap">
              {buttonVariants.map((variant) => (
                <IconButton key={variant} variant={variant} aria-label={`Bookmark (${variant})`}>
                  <BookmarkIcon />
                </IconButton>
              ))}
            </Flex>
            <Flex gap="3" align="center" wrap="wrap">
              {buttonVariants.map((variant) => (
                <IconButton
                  key={variant}
                  variant={variant}
                  highContrast
                  aria-label={`Bookmark (${variant}, high contrast)`}
                >
                  <BookmarkIcon />
                </IconButton>
              ))}
            </Flex>
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>
          Each size matches the height of a Button of the same size; icons grow from 15px to 26px.
        </P>
        <Demo layout="stretch">
          <Box overflowX="auto">
            <Grid columns="64px repeat(4, max-content)" gapX="6" gapY="3" align="center">
              <span />
              {buttonSizes.map((size) => (
                <Label key={size}>Size {size}</Label>
              ))}
              {buttonVariants.map((variant) => (
                <Fragment key={variant}>
                  <Label>{variant}</Label>
                  {buttonSizes.map((size) => (
                    <Flex key={size} gap="2" align="center">
                      <IconButton size={size} variant={variant} aria-label="Search">
                        <MagnifyingGlassIcon />
                      </IconButton>
                      <Button size={size} variant={variant}>
                        Search
                      </Button>
                    </Flex>
                  ))}
                </Fragment>
              ))}
            </Grid>
          </Box>
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <Demo>
          {themeRadii.map((radius) => (
            <IconButton
              key={radius}
              radius={radius}
              variant="soft"
              aria-label={`Settings (${radius})`}
            >
              <GearIcon />
            </IconButton>
          ))}
          <IconButton color="crimson" aria-label="Like">
            <HeartIcon />
          </IconButton>
          <IconButton color="jade" variant="surface" aria-label="Like">
            <HeartIcon />
          </IconButton>
          <IconButton color="gray" variant="outline" aria-label="Like">
            <HeartIcon />
          </IconButton>
          <IconButton size={{ initial: '1', md: '3' }} variant="classic" aria-label="Next">
            <ArrowRightIcon />
          </IconButton>
        </Demo>
      </Section>

      <Section {...toc[4]}>
        <Demo>
          <Flex direction="column" gap="3">
            <Flex gap="3" align="center" wrap="wrap">
              {buttonVariants.map((variant) => (
                <IconButton key={variant} variant={variant} disabled aria-label="Bookmark">
                  <BookmarkIcon />
                </IconButton>
              ))}
            </Flex>
            <Flex gap="3" align="center" wrap="wrap">
              {buttonVariants.map((variant) => (
                <IconButton key={variant} variant={variant} loading aria-label="Bookmark">
                  <BookmarkIcon />
                </IconButton>
              ))}
            </Flex>
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[5]}>
        <P>
          A <Code>ghost</Code> icon button lines its icon up with the content around it.
        </P>
        <Demo layout="stretch">
          <Flex direction="column" align="start" gap="3" className={exampleStyles.outline}>
            <Text size="2">Text at the edge of the box</Text>
            {buttonSizes.map((size) => (
              <IconButton
                key={size}
                variant="ghost"
                size={size}
                aria-label={`Close (size ${size})`}
              >
                <Cross2Icon />
              </IconButton>
            ))}
          </Flex>
        </Demo>
      </Section>
    </DocsPage>
  );
}
