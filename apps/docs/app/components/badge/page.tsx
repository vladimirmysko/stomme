import type { Metadata } from 'next';
import {
  Badge,
  badgeSizes,
  badgeVariants,
  Code,
  Flex,
  Text,
  themeRadii,
} from '@vladimirmysko/stomme';
import { CheckIcon } from '@vladimirmysko/stomme/icons';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Badge' };

const toc = [
  { id: 'size', title: 'Size' },
  { id: 'variant', title: 'Variant' },
  { id: 'colour', title: 'Colour' },
  { id: 'high-contrast', title: 'High contrast' },
  { id: 'radius', title: 'Radius' },
  { id: 'with-an-icon', title: 'With an icon' },
  { id: 'as-a-link', title: 'As a link' },
] as const;

const colors = ['indigo', 'cyan', 'orange', 'crimson'] as const;

export default function BadgePage() {
  return (
    <DocsPage
      title="Badge"
      description="A short label for a status, a category or a count."
      toc={toc}
    >
      <Demo>
        <Badge color="orange">In progress</Badge>
        <Badge color="blue">In review</Badge>
        <Badge color="green">Complete</Badge>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { Badge } from '@vladimirmysko/stomme';

<Badge color="green">Complete</Badge>
`}</CodeBlock>
      <P>
        A <Code>span</Code>. Base UI has no badge, so Badge is built on its <Code>useRender</Code>,
        like the typography components, and runs on the server.
      </P>

      <Section {...toc[0]}>
        <P>
          Three sizes. <Code>size</Code> is responsive; <Code>1</Code> by default.
        </P>
        <Demo>
          <Flex gap="3" align="center">
            {badgeSizes.map((size) => (
              <Badge key={size} size={size}>
                New
              </Badge>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>soft</Code> (the default), <Code>solid</Code>, <Code>surface</Code> or{' '}
          <Code>outline</Code>.
        </P>
        <Demo>
          {badgeVariants.map((variant) => (
            <Badge key={variant} variant={variant}>
              New
            </Badge>
          ))}
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <Demo>
          {colors.map((color) => (
            <Badge key={color} color={color}>
              New
            </Badge>
          ))}
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <Demo>
          <Flex direction="column" gap="2">
            {badgeVariants.map((variant) => (
              <Flex key={variant} gap="2">
                {colors.map((color) => (
                  <Badge key={color} variant={variant} color={color}>
                    New
                  </Badge>
                ))}
                {colors.map((color) => (
                  <Badge key={color} variant={variant} color={color} highContrast>
                    New
                  </Badge>
                ))}
              </Flex>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[4]}>
        <Demo>
          {themeRadii.map((radius) => (
            <Badge key={radius} radius={radius}>
              New
            </Badge>
          ))}
        </Demo>
      </Section>

      <Section {...toc[5]}>
        <P>Children sit in a row, spaced by the size&rsquo;s gap.</P>
        <Demo>
          <Badge color="green">
            <CheckIcon />
            Complete
          </Badge>
          <Badge color="green" size="3">
            <CheckIcon />
            Complete
          </Badge>
        </Demo>
      </Section>

      <Section {...toc[6]}>
        <P>
          Render the badge as another element with <Code>render</Code>. A link or a button starts
          from no browser styles and gets a focus ring.
        </P>
        <Demo>
          <Flex gap="3" align="center">
            <Badge render={<a href="#as-a-link" />} variant="surface">
              3 unread
            </Badge>
            <Text size="2" color="gray">
              Tab to it to see the focus ring (Option-Tab in Safari)
            </Text>
          </Flex>
        </Demo>
        <CodeBlock>{`
<Badge render={<a href="/inbox" />} variant="surface">
  3 unread
</Badge>
`}</CodeBlock>
      </Section>
    </DocsPage>
  );
}
