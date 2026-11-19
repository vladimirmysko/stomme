import { accentColors, Box, Container, Flex, Grid, grayColors, Theme } from 'stomme';

import { AppearanceToggle } from './appearance-toggle';
import styles from './page.module.css';

// A server component: the layout components render here without 'use client'.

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
          <h1 className={styles.title}>Stomme</h1>
          <p className={styles.lead}>
            Tokens check: every accent scale through <code>&lt;Theme accentColor&gt;</code>, each
            with its natural gray.
          </p>
        </div>
        <AppearanceToggle />
      </Flex>

      <Box render={<section />} mb="8">
        <h2 className={styles.heading}>Layout</h2>
        <p className={styles.caption}>
          <code>
            Grid columns=&#123;&#123; initial: &apos;1&apos;, sm: &apos;2&apos;, md: &apos;4&apos;
            &#125;&#125;
          </code>
        </p>
        <Grid columns={{ initial: '1', sm: '2', md: '4' }} gap="3">
          {['1', '2', '3', '4'].map((n) => (
            <Tile key={n}>{n}</Tile>
          ))}
        </Grid>

        <p className={styles.caption}>
          <code>
            Flex direction=&#123;&#123; initial: &apos;column&apos;, sm: &apos;row&apos;
            &#125;&#125;
          </code>
          , the middle item with <code>flexGrow=&quot;1&quot;</code>
        </p>
        <Flex direction={{ initial: 'column', sm: 'row' }} gap="3">
          <Tile>fixed</Tile>
          <Box flexGrow="1">
            <Tile>grows</Tile>
          </Box>
          <Tile>fixed</Tile>
        </Flex>

        <p className={styles.caption}>
          <code>Grid areas</code> with <code>gridArea</code> children, arbitrary{' '}
          <code>columns=&quot;160px 1fr&quot;</code>
        </p>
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

        <p className={styles.caption}>
          <code>Container size=&quot;1&quot; align=&quot;left&quot;</code> inside a bordered box
        </p>
        <Box className={styles.outline}>
          <Container size="1" align="left">
            <Tile>448px at most, on the left</Tile>
          </Container>
        </Box>
      </Box>

      <Box render={<section />} mb="8">
        <h2 className={styles.heading}>Accent colours</h2>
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
        <h2 className={styles.heading}>Gray colours</h2>
        {grayColors.map((gray) => (
          <Theme key={gray} accentColor="gray" grayColor={gray}>
            <Scale label={gray} />
            <Scale label={`${gray} alpha`} alpha />
          </Theme>
        ))}
      </Box>

      <Box render={<section />}>
        <h2 className={styles.heading}>Nested themes</h2>
        <Grid columns="repeat(auto-fit, minmax(280px, 1fr))" gap="4">
          <Theme appearance="dark" accentColor="crimson" className={styles.card}>
            <strong>Always dark</strong>
            <span className={styles.solid}>crimson 9</span>
            <Theme appearance="light" accentColor="jade" radius="full" className={styles.card}>
              <strong>Light inside dark</strong>
              <span className={styles.solid}>jade 9, full radius</span>
            </Theme>
          </Theme>
          <Theme appearance="light" accentColor="amber" scaling="110%" className={styles.card}>
            <strong>Always light, 110%</strong>
            <span className={styles.solid}>amber 9 with contrast text</span>
          </Theme>
        </Grid>
      </Box>
    </Container>
  );
}
