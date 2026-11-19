import {
  accentColors,
  Blockquote,
  Box,
  Code,
  codeVariants,
  Container,
  Em,
  Flex,
  Grid,
  grayColors,
  Heading,
  Kbd,
  Link,
  linkUnderlines,
  Quote,
  Strong,
  Text,
  textSizes,
  Theme,
} from 'stomme';

import { AppearanceToggle } from './appearance-toggle';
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
