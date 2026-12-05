import type { Metadata } from 'next';
import { Avatar, avatarSizes, Code, Flex, Text, themeRadii } from '@vladimirmysko/stomme';
import { PersonIcon } from '@vladimirmysko/stomme/icons';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Avatar' };

/** The photo radix-ui.com uses in its Avatar examples. */
const photo =
  'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?&w=256&h=256&q=70&crop=focalpoint&fp-x=0.5&fp-y=0.3&fp-z=1&fit=crop';

const toc = [
  { id: 'size', title: 'Size' },
  { id: 'variant', title: 'Variant' },
  { id: 'colour', title: 'Colour' },
  { id: 'high-contrast', title: 'High contrast' },
  { id: 'radius', title: 'Radius' },
  { id: 'fallback', title: 'Fallback' },
  { id: 'lazy-loading', title: 'Lazy loading' },
  { id: 'as-a-link', title: 'As a link' },
] as const;

const colors = ['indigo', 'cyan', 'orange', 'crimson'] as const;

export default function AvatarPage() {
  return (
    <DocsPage
      title="Avatar"
      description="An image of a person or a thing, with initials or an icon in its place when there is no image."
      toc={toc}
    >
      <Demo>
        <Avatar src={photo} alt="A woman with a fringe" fallback="A" />
        <Avatar fallback="A" />
      </Demo>
      <CodeBlock title="Anatomy">{`
import { Avatar } from '@vladimirmysko/stomme';

<Avatar src="/people/ada.png" alt="Ada Lovelace" fallback="AL" />
`}</CodeBlock>
      <P>
        Built on Base UI&rsquo;s Avatar. The image attributes (<Code>src</Code>, <Code>srcSet</Code>
        , <Code>sizes</Code>, <Code>alt</Code>, <Code>loading</Code>, …) go to the <Code>img</Code>;{' '}
        <Code>ref</Code>, <Code>render</Code> and every other prop go to the root, a{' '}
        <Code>span</Code>.
      </P>

      <Section {...toc[0]}>
        <P>
          Nine sizes, from 24px to 160px. <Code>size</Code> is responsive.
        </P>
        <Demo>
          <Flex gap="4" align="center" wrap="wrap">
            {avatarSizes.map((size) => (
              <Avatar key={size} size={size} src={photo} alt="" fallback="A" />
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[1]}>
        <P>
          The variant fills the fallback: <Code>soft</Code> (the default) or <Code>solid</Code>.
        </P>
        <Demo>
          <Avatar variant="solid" fallback="A" />
          <Avatar variant="soft" fallback="A" />
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <Demo>
          {colors.map((color) => (
            <Avatar key={color} color={color} fallback="A" />
          ))}
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <Demo>
          <Flex direction="column" gap="2">
            {(['solid', 'soft'] as const).map((variant) => (
              <Flex key={variant} gap="2">
                {colors.map((color) => (
                  <Avatar key={color} variant={variant} color={color} fallback="A" />
                ))}
                {colors.map((color) => (
                  <Avatar key={color} variant={variant} color={color} highContrast fallback="A" />
                ))}
              </Flex>
            ))}
          </Flex>
        </Demo>
      </Section>

      <Section {...toc[4]}>
        <Demo>
          {themeRadii.map((radius) => (
            <Avatar key={radius} radius={radius} fallback="A" />
          ))}
        </Demo>
      </Section>

      <Section {...toc[5]}>
        <P>
          The fallback shows when there is no image or it fails to load; while the image loads, the
          avatar is an empty tint. One or two letters are sized to fit and set in capitals. A Stomme
          icon grows with the avatar, to half its size, unless it has its own <Code>width</Code> or{' '}
          <Code>height</Code>.
        </P>
        <Demo>
          <Flex direction="column" gap="3">
            <Flex gap="2" align="center">
              <Avatar fallback="A" />
              <Avatar fallback="AB" />
              <Avatar fallback={<PersonIcon />} />
              <Avatar src="/missing.png" alt="" fallback="A" />
            </Flex>
            <Flex gap="2" align="center">
              {avatarSizes.slice(0, 6).map((size) => (
                <Avatar key={size} size={size} fallback={<PersonIcon />} />
              ))}
            </Flex>
          </Flex>
        </Demo>
        <CodeBlock>{`
import { PersonIcon } from '@vladimirmysko/stomme/icons';

<Avatar fallback={<PersonIcon />} />
`}</CodeBlock>
      </Section>

      <Section {...toc[6]}>
        <P>
          By default the image is preloaded, and the <Code>img</Code> appears once it has loaded.
          With <Code>loading=&quot;lazy&quot;</Code> it loads in place, when it nears the viewport,
          hidden until it has loaded: use it for long lists of people.
        </P>
        <CodeBlock>{`
{people.map((person) => (
  <Avatar key={person.id} src={person.photo} alt="" fallback={person.initials} loading="lazy" />
))}
`}</CodeBlock>
      </Section>

      <Section {...toc[7]}>
        <P>
          Render the avatar as another element with <Code>render</Code>. A link or a button gets a
          focus ring; name it, since the image is only part of its name.
        </P>
        <P>
          Safari skips links when tabbing unless &ldquo;Press Tab to highlight each item on a
          webpage&rdquo; is on in its Advanced settings; Option-Tab reaches them either way. Buttons
          are always in the tab order.
        </P>
        <Demo>
          <Flex gap="3" align="center">
            <Avatar
              render={<a href="#as-a-link" />}
              aria-label="Your profile"
              src={photo}
              alt=""
              fallback="A"
              radius="full"
            />
            <Text size="2" color="gray">
              Tab to it to see the focus ring (Option-Tab in Safari)
            </Text>
          </Flex>
        </Demo>
        <CodeBlock>{`
<Avatar render={<a href="/profile" />} aria-label="Your profile" src={photo} alt="" fallback="A" />
`}</CodeBlock>
      </Section>
    </DocsPage>
  );
}
