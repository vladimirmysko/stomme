import { Fragment } from 'react';
import {
  accentColors,
  Blockquote,
  Box,
  Button,
  buttonSizes,
  buttonVariants,
  Code,
  codeVariants,
  Container,
  Em,
  Field,
  fieldSizes,
  fieldVariants,
  Flex,
  Grid,
  grayColors,
  Heading,
  IconButton,
  Kbd,
  Link,
  linkUnderlines,
  Quote,
  Strong,
  Text,
  textSizes,
  Theme,
  themeRadii,
} from 'stomme';
import {
  ArrowRightIcon,
  BookmarkIcon,
  Cross2Icon,
  DotsHorizontalIcon,
  GearIcon,
  HeartIcon,
  MagnifyingGlassIcon,
  Pencil1Icon,
} from 'stomme/icons';

import { AppearanceToggle } from './appearance-toggle';
import { LoadingButton } from './loading-button';
import styles from './page.module.css';

// A server component: the layout and typography components render here without 'use client'.

const steps = Array.from({ length: 12 }, (_, i) => i + 1);

function Scale({ label, alpha = false }: { label: string; alpha?: boolean }) {
  return (
    <div className={styles.row}>
      <span className={styles.label}>{label}</span>
      {steps.map((step) => (
        <span
          key={step}
          className={styles.swatch}
          style={{ background: `var(--accent-${alpha ? 'a' : ''}${step})` }}
          title={`--accent-${alpha ? 'a' : ''}${step}`}
        />
      ))}
    </div>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <Heading render={<h2 />} size="5" mb="4">
      {children}
    </Heading>
  );
}

function Caption({ children }: { children: React.ReactNode }) {
  return (
    <Text render={<p />} size="2" color="gray" mt="5" mb="2">
      {children}
    </Text>
  );
}

function Tile({ children }: { children: React.ReactNode }) {
  return (
    <Flex align="center" justify="center" p="3" minHeight="48px" className={styles.tile}>
      {children}
    </Flex>
  );
}

export default function Home() {
  return (
    <Container size="3" px="5" py="8" render={<main />}>
      <Flex render={<header />} gap="4" align="start" justify="between" mb="7">
        <div>
          <Heading size="8">Stomme</Heading>
          <Text render={<p />} color="gray" mt="2">
            Tokens check: every accent scale through <Code>&lt;Theme accentColor&gt;</Code>, each
            with its natural gray.
          </Text>
        </div>
        <AppearanceToggle />
      </Flex>

      <Box render={<section />} mb="8">
        <SectionHeading>Layout</SectionHeading>
        <Caption>
          <Code>
            Grid columns=&#123;&#123; initial: &apos;1&apos;, sm: &apos;2&apos;, md: &apos;4&apos;
            &#125;&#125;
          </Code>
        </Caption>
        <Grid columns={{ initial: '1', sm: '2', md: '4' }} gap="3">
          {['1', '2', '3', '4'].map((n) => (
            <Tile key={n}>{n}</Tile>
          ))}
        </Grid>

        <Caption>
          <Code>
            Flex direction=&#123;&#123; initial: &apos;column&apos;, sm: &apos;row&apos;
            &#125;&#125;
          </Code>
          , the middle item with <Code>flexGrow=&quot;1&quot;</Code>
        </Caption>
        <Flex direction={{ initial: 'column', sm: 'row' }} gap="3">
          <Tile>fixed</Tile>
          <Box flexGrow="1">
            <Tile>grows</Tile>
          </Box>
          <Tile>fixed</Tile>
        </Flex>

        <Caption>
          <Code>Grid areas</Code> with <Code>gridArea</Code> children, arbitrary{' '}
          <Code>columns=&quot;160px 1fr&quot;</Code>
        </Caption>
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
            <Tile>aside, hidden below sm</Tile>
          </Box>
          <Box gridArea="main">
            <Tile>main</Tile>
          </Box>
          <Box gridArea="footer">
            <Tile>footer</Tile>
          </Box>
        </Grid>

        <Caption>
          <Code>Container size=&quot;1&quot; align=&quot;left&quot;</Code> inside a bordered box
        </Caption>
        <Box className={styles.outline}>
          <Container size="1" align="left">
            <Tile>448px at most, on the left</Tile>
          </Container>
        </Box>
      </Box>

      <Box render={<section id="typography" />} mb="8">
        <SectionHeading>Typography</SectionHeading>
        <Caption>
          <Code>Text size</Code> 1 to 9
        </Caption>
        <Flex direction="column" gap="2">
          {textSizes.map((size) => (
            <Text key={size} size={size} truncate render={<div />}>
              {size}. The quick brown fox jumps over the lazy dog
            </Text>
          ))}
        </Flex>

        <Caption>
          <Code>weight</Code>, <Code>color</Code> and <Code>highContrast</Code>
        </Caption>
        <Flex gap="4" wrap="wrap">
          <Text weight="light">Light</Text>
          <Text weight="regular">Regular</Text>
          <Text weight="medium">Medium</Text>
          <Text weight="bold">Bold</Text>
          <Text color="crimson">Crimson</Text>
          <Text color="crimson" highContrast>
            Crimson, high contrast
          </Text>
          <Text color="gray">Gray</Text>
        </Flex>

        <Caption>
          Headings at sizes 3, 5 and 7; <Code>trim=&quot;both&quot;</Code> on the right
        </Caption>
        <Grid columns="2" gap="4">
          <Flex direction="column" gap="3" className={styles.outline}>
            <Heading render={<h3 />} size="7">
              Untrimmed
            </Heading>
            <Heading render={<h4 />} size="5">
              Leading above and below
            </Heading>
            <Heading render={<h5 />} size="3">
              Kept as it is
            </Heading>
          </Flex>
          <Flex direction="column" gap="3" className={styles.outline}>
            <Heading render={<h3 />} size="7" trim="both">
              Trimmed
            </Heading>
            <Heading render={<h4 />} size="5" trim="both">
              Edges meet the glyphs
            </Heading>
            <Heading render={<h5 />} size="3" trim="both">
              Optically even padding
            </Heading>
          </Flex>
        </Grid>

        <Caption>Inline elements inside a paragraph</Caption>
        <Text render={<p />} size="3">
          Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to search, or <Kbd variant="soft">Shift</Kbd> +{' '}
          <Kbd variant="soft">?</Kbd> for shortcuts. <Strong>Strong text</Strong> stands out,{' '}
          <Em>emphasis</Em> leans, and <Quote>a short quote</Quote> keeps its marks. Install with{' '}
          <Code>bun add stomme</Code>, then read the <Link href="#typography">guide</Link>.
        </Text>

        <Caption>
          <Code>Code variant</Code>, also as a link
        </Caption>
        <Flex gap="3" align="center" wrap="wrap">
          {codeVariants.map((variant) => (
            <Code key={variant} variant={variant}>
              {variant}
            </Code>
          ))}
          {codeVariants.map((variant) => (
            <Code key={variant} variant={variant} color="jade" highContrast>
              {variant}
            </Code>
          ))}
          <Link href="#typography">
            <Code>linked code</Code>
          </Link>
        </Flex>

        <Caption>
          <Code>Link underline</Code>, and a Link inside coloured text
        </Caption>
        <Flex gap="4" wrap="wrap">
          {linkUnderlines.map((underline) => (
            <Link key={underline} href="#typography" underline={underline}>
              underline {underline}
            </Link>
          ))}
          <Link href="#typography" highContrast>
            high contrast
          </Link>
          <Text color="amber">
            Amber text with <Link href="#typography">a link</Link>
          </Text>
        </Flex>

        <Caption>
          <Code>Blockquote</Code> and <Code>truncate</Code> at 240px
        </Caption>
        <Flex direction="column" gap="4">
          <Blockquote>
            A blockquote sets a longer passage apart from the text around it, with a bar in the
            accent colour at its start.
          </Blockquote>
          <Box maxWidth="240px">
            <Text render={<p />} truncate>
              This sentence is far too long to fit in two hundred and forty pixels.
            </Text>
          </Box>
        </Flex>
      </Box>

      <Box render={<section id="buttons" />} mb="8">
        <SectionHeading>Buttons</SectionHeading>
        <Caption>
          <Code>Button variant</Code>, then with <Code>highContrast</Code>
        </Caption>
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

        <Caption>
          Every <Code>size</Code> and <Code>radius</Code> of each variant; icons grow with the size
        </Caption>
        <Flex direction="column" gap="5">
          {buttonVariants.map((variant) => (
            <Grid
              key={variant}
              columns="64px repeat(5, max-content)"
              gapX="5"
              gapY="3"
              align="center"
            >
              <Text size="1" color="gray">
                {variant}
              </Text>
              {themeRadii.map((radius) => (
                <Text key={radius} size="1" color="gray">
                  {radius}
                </Text>
              ))}
              {buttonSizes.map((size) => (
                <Fragment key={size}>
                  <Text size="1" color="gray">
                    Size {size}
                  </Text>
                  {themeRadii.map((radius) => (
                    <Box key={radius}>
                      <Button size={size} variant={variant} radius={radius}>
                        Next <ArrowRightIcon />
                      </Button>
                    </Box>
                  ))}
                </Fragment>
              ))}
            </Grid>
          ))}
        </Flex>

        <Caption>
          <Code>color</Code>, <Code>radius</Code> and a responsive{' '}
          <Code>size=&#123;&#123; initial: &apos;1&apos;, md: &apos;3&apos; &#125;&#125;</Code>
        </Caption>
        <Flex gap="3" align="center" wrap="wrap">
          <Button color="crimson">Crimson</Button>
          <Button color="jade" variant="soft">
            Jade
          </Button>
          <Button color="amber">Amber</Button>
          <Button color="gray" variant="surface">
            Gray
          </Button>
          {themeRadii.map((radius) => (
            <Button key={radius} radius={radius} variant="outline">
              {radius}
            </Button>
          ))}
          <Button size={{ initial: '1', md: '3' }} variant="classic">
            Responsive <ArrowRightIcon />
          </Button>
        </Flex>

        <Caption>
          <Code>disabled</Code>
        </Caption>
        <Flex gap="3" align="center" wrap="wrap">
          {buttonVariants.map((variant) => (
            <Button key={variant} variant={variant} disabled>
              {variant}
            </Button>
          ))}
        </Flex>

        <Caption>
          <Code>loading</Code>; the buttons on the right load for two seconds when clicked
        </Caption>
        <Flex gap="3" align="center" wrap="wrap">
          <Button loading>Saving</Button>
          <Button loading variant="soft">
            Saving
          </Button>
          <Button loading variant="classic" size="4">
            Saving
          </Button>
          <LoadingButton variant="solid" />
          <LoadingButton variant="surface" />
        </Flex>

        <Caption>
          A <Code>ghost</Code> button lines its label up with the text around it
        </Caption>
        <Flex direction="column" align="start" gap="3" className={styles.outline}>
          <Text size="2">Text at the edge of the box</Text>
          <Button variant="ghost">
            <Pencil1Icon /> Ghost, size 2
          </Button>
          <Button variant="ghost" size="3">
            <Pencil1Icon /> Ghost, size 3
          </Button>
        </Flex>

        <Caption>
          Margin props add to that offset: with <Code>mt=&quot;4&quot;</Code>, a ghost button&apos;s
          label sits where a soft button&apos;s edge does
        </Caption>
        <Flex direction="column" align="start" className={styles.outline}>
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
        </Flex>
      </Box>

      <Box render={<section id="icon-buttons" />} mb="8">
        <SectionHeading>Icon buttons</SectionHeading>
        <Caption>
          <Code>IconButton variant</Code>, then with <Code>highContrast</Code>
        </Caption>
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

        <Caption>
          Every <Code>size</Code> of each variant, beside a Button of the same size; icons grow from
          15px to 26px
        </Caption>
        <Grid columns="64px repeat(4, max-content)" gapX="6" gapY="3" align="center">
          <span />
          {buttonSizes.map((size) => (
            <Text key={size} size="1" color="gray">
              Size {size}
            </Text>
          ))}
          {buttonVariants.map((variant) => (
            <Fragment key={variant}>
              <Text size="1" color="gray">
                {variant}
              </Text>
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

        <Caption>
          <Code>radius</Code>, <Code>color</Code> and a responsive{' '}
          <Code>size=&#123;&#123; initial: &apos;1&apos;, md: &apos;3&apos; &#125;&#125;</Code>
        </Caption>
        <Flex gap="3" align="center" wrap="wrap">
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
        </Flex>

        <Caption>
          <Code>disabled</Code>, then <Code>loading</Code>
        </Caption>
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

        <Caption>
          A <Code>ghost</Code> icon button lines its icon up with the content around it
        </Caption>
        <Flex direction="column" align="start" gap="3" className={styles.outline}>
          <Text size="2">Text at the edge of the box</Text>
          {buttonSizes.map((size) => (
            <IconButton key={size} variant="ghost" size={size} aria-label={`Close (size ${size})`}>
              <Cross2Icon />
            </IconButton>
          ))}
        </Flex>
      </Box>

      <Box render={<section id="fields" />} mb="8">
        <SectionHeading>Fields</SectionHeading>
        <Caption>
          <Code>Field.Control variant</Code> at every <Code>size</Code>, with slots on both sides
        </Caption>
        <Grid columns={{ initial: '1', sm: '3' }} gap="3">
          {fieldVariants.map((variant) => (
            <Flex key={variant} direction="column" gap="3">
              {fieldSizes.map((size) => (
                <Field.Control
                  key={size}
                  variant={variant}
                  size={size}
                  placeholder={`Search the docs (${variant}, ${size})`}
                  aria-label="Search the docs"
                >
                  <Field.Slot>
                    <MagnifyingGlassIcon />
                  </Field.Slot>
                  <Field.Slot>
                    <IconButton variant="ghost" size={size === '3' ? '2' : '1'} aria-label="More">
                      <DotsHorizontalIcon />
                    </IconButton>
                  </Field.Slot>
                </Field.Control>
              ))}
            </Flex>
          ))}
        </Grid>

        <Caption>
          <Code>color</Code>, <Code>radius</Code>, a slot with its own colour, and a responsive{' '}
          <Code>size</Code>
        </Caption>
        <Grid columns={{ initial: '1', sm: '2' }} gap="3">
          <Field.Control
            variant="soft"
            color="crimson"
            placeholder="Crimson, soft"
            aria-label="Crimson"
          />
          <Field.Control radius="full" placeholder="Full radius" aria-label="Full radius">
            <Field.Slot color="jade">
              <BookmarkIcon />
            </Field.Slot>
          </Field.Control>
          <Field.Control
            radius="none"
            variant="classic"
            placeholder="No radius"
            aria-label="No radius"
          />
          <Field.Control
            size={{ initial: '1', md: '3' }}
            placeholder="Size 1, 3 from md"
            aria-label="Responsive"
          >
            <Field.Slot side="right">
              <Kbd>⌘K</Kbd>
            </Field.Slot>
          </Field.Control>
        </Grid>

        <Caption>
          <Code>disabled</Code>, <Code>readOnly</Code>, <Code>type=&quot;date&quot;</Code> and{' '}
          <Code>type=&quot;password&quot;</Code>
        </Caption>
        <Grid columns={{ initial: '1', sm: '3' }} gap="3">
          {fieldVariants.map((variant) => (
            <Flex key={variant} direction="column" gap="3">
              <Field.Control
                variant={variant}
                disabled
                placeholder="Disabled"
                aria-label="Disabled"
              />
              <Field.Control
                variant={variant}
                readOnly
                defaultValue="Read only"
                aria-label="Read only"
              />
              <Field.Control variant={variant} type="date" aria-label="Date" />
              <Field.Control
                variant={variant}
                type="password"
                defaultValue="secret"
                aria-label="Password"
              >
                <Field.Slot side="right">
                  <Cross2Icon />
                </Field.Slot>
              </Field.Control>
            </Flex>
          ))}
        </Grid>

        <Caption>
          <Code>Field.Root</Code> with a label, a description and errors. Validated on blur: type an
          invalid address, or type and clear the name
        </Caption>
        <Grid columns={{ initial: '1', sm: '2' }} gap="5" maxWidth="640px">
          <Field.Root validationMode="onBlur">
            <Field.Label>Name</Field.Label>
            <Field.Control required placeholder="Ada Lovelace" />
            <Field.Description>Visible on your profile</Field.Description>
            <Field.Error match="valueMissing">Please enter your name</Field.Error>
          </Field.Root>
          <Field.Root validationMode="onBlur">
            <Field.Label>Email</Field.Label>
            <Field.Control type="email" required placeholder="ada@example.com" />
            <Field.Error match="valueMissing">Please enter an email address</Field.Error>
            <Field.Error match="typeMismatch">
              That doesn&apos;t look like an email address
            </Field.Error>
          </Field.Root>
        </Grid>

        <Caption>
          <Code>invalid</Code> on <Code>Field.Root</Code>, in each variant
        </Caption>
        <Grid columns={{ initial: '1', sm: '3' }} gap="5">
          {fieldVariants.map((variant) => (
            <Field.Root key={variant} invalid>
              <Field.Label>Username</Field.Label>
              <Field.Control variant={variant} defaultValue="ada!">
                <Field.Slot>@</Field.Slot>
              </Field.Control>
              <Field.Error match>Letters and numbers only</Field.Error>
            </Field.Root>
          ))}
        </Grid>

        <Caption>
          <Code>gap</Code> on <Code>Field.Root</Code>: <Code>2</Code> (the default), <Code>1</Code>{' '}
          and a responsive{' '}
          <Code>&#123;&#123; initial: &apos;1&apos;, md: &apos;4&apos; &#125;&#125;</Code>
        </Caption>
        <Grid columns={{ initial: '1', sm: '3' }} gap="5" align="start">
          {([undefined, '1', { initial: '1', md: '4' }] as const).map((gap, index) => (
            <Field.Root key={index} gap={gap}>
              <Field.Label>Name</Field.Label>
              <Field.Control placeholder="Ada Lovelace" />
              <Field.Description>Visible on your profile</Field.Description>
            </Field.Root>
          ))}
        </Grid>
      </Box>

      <Box render={<section />} mb="8">
        <SectionHeading>Accent colours</SectionHeading>
        <div className={styles.steps}>
          <span className={styles.label} />
          {steps.map((step) => (
            <span key={step} className={styles.stepNumber}>
              {step}
            </span>
          ))}
        </div>
        {accentColors.map((color) => (
          <Theme key={color} accentColor={color}>
            <Scale label={color} />
          </Theme>
        ))}
      </Box>

      <Box render={<section />} mb="8">
        <SectionHeading>Gray colours</SectionHeading>
        {grayColors.map((gray) => (
          <Theme key={gray} accentColor="gray" grayColor={gray}>
            <Scale label={gray} />
            <Scale label={`${gray} alpha`} alpha />
          </Theme>
        ))}
      </Box>

      <Box render={<section />}>
        <SectionHeading>Nested themes</SectionHeading>
        <Grid columns="repeat(auto-fit, minmax(280px, 1fr))" gap="4">
          <Theme appearance="dark" accentColor="crimson" className={styles.card}>
            <Strong>Always dark</Strong>
            <span className={styles.solid}>crimson 9</span>
            <Theme appearance="light" accentColor="jade" radius="full" className={styles.card}>
              <Strong>Light inside dark</Strong>
              <span className={styles.solid}>jade 9, full radius</span>
            </Theme>
          </Theme>
          <Theme appearance="light" accentColor="amber" scaling="110%" className={styles.card}>
            <Strong>Always light, 110%</Strong>
            <span className={styles.solid}>amber 9 with contrast text</span>
          </Theme>
        </Grid>
      </Box>
    </Container>
  );
}
