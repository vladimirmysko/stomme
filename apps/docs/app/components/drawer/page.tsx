import type { Metadata } from 'next';
import {
  Box,
  Button,
  Code,
  Drawer,
  drawerSizes,
  Field,
  Flex,
  Strong,
  Text,
} from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Drawer' };

const toc = [
  { id: 'usage-guidelines', title: 'Usage guidelines' },
  { id: 'swipe-direction', title: 'Swipe direction' },
  { id: 'size', title: 'Size' },
  { id: 'width', title: 'Width' },
  { id: 'snap-points', title: 'Snap points' },
  { id: 'nested', title: 'Nested drawers' },
  { id: 'non-modal', title: 'Non-modal' },
  { id: 'indent', title: 'Indent effect' },
  { id: 'swipe-to-open', title: 'Swipe to open' },
  { id: 'virtual-keyboard', title: 'Virtual keyboard' },
] as const;

/** The button at the bottom of the examples. */
function Actions({ children = 'Close' }: { children?: string }) {
  return (
    <Flex mt="4" justify="end">
      <Drawer.Close render={<Button variant="soft" color="gray" />}>{children}</Drawer.Close>
    </Flex>
  );
}

export default function DrawerPage() {
  return (
    <DocsPage
      title="Drawer"
      description="A panel that slides in from an edge of the screen and is swiped away. Base UI's Drawer, with the look of a Radix Themes Dialog."
      toc={toc}
    >
      <Demo>
        <Drawer.Root swipeDirection="right">
          <Drawer.Trigger render={<Button />}>Open drawer</Drawer.Trigger>
          <Drawer.Content>
            <Drawer.Title>Notifications</Drawer.Title>
            <Drawer.Description size="2">You are all caught up. Good job!</Drawer.Description>
            <Actions />
          </Drawer.Content>
        </Drawer.Root>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { Button, Drawer } from '@vladimirmysko/stomme';

<Drawer.Root>
  <Drawer.Trigger render={<Button />} />
  <Drawer.Content>
    <Drawer.Title />
    <Drawer.Description />
    <Drawer.Close render={<Button />} />
  </Drawer.Content>
</Drawer.Root>
`}</CodeBlock>

      <Section {...toc[0]}>
        <P>
          <Strong>A Drawer is a Dialog you can swipe.</Strong> Use it where a touch screen asks for
          a sheet to drag away, or for a panel that comes from a side. For a window that appears in
          the middle of the page, use a Dialog.
        </P>
        <P>
          <Strong>Give every drawer a </Strong>
          <Code>Drawer.Title</Code>: it names the drawer for assistive technology. Add a{' '}
          <Code>Drawer.Description</Code> when the title alone doesn&apos;t say what it is for.
        </P>
        <P>
          <Strong>It closes on </Strong>
          <Code>Esc</Code>, a press outside, a swipe and <Code>Drawer.Close</Code>. Pass{' '}
          <Code>disablePointerDismissal</Code> to <Code>Drawer.Root</Code> when a stray click would
          lose work.
        </P>
        <P>
          <Strong>Focus goes to the drawer itself</Strong> when it opens, so a touch keyboard
          doesn&apos;t pop up, and back to the trigger when it closes. Pass{' '}
          <Code>initialFocus</Code> or <Code>finalFocus</Code> to <Code>Drawer.Content</Code> to
          choose others.
        </P>
        <P>
          <Strong>Style the buttons with </Strong>
          <Code>render</Code>: <Code>Trigger</Code> and <Code>Close</Code> are behaviour only, and
          render a plain <Code>button</Code> without it.
        </P>
        <P>
          <Strong>Content scrolls on its own.</Strong> Everything inside <Code>Drawer.Content</Code>{' '}
          sits in Base UI&apos;s Content, which scrolls when it is taller than the drawer and lets a
          mouse select its text without starting a swipe. Add <Code>data-base-ui-swipe-ignore</Code>{' '}
          to an element that handles its own drags, such as a carousel.
        </P>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>swipeDirection</Code> on <Code>Drawer.Root</Code> is the way the drawer is swiped
          away, which is also the edge it comes from: <Code>&quot;down&quot;</Code> (the default) is
          a bottom sheet, <Code>&quot;up&quot;</Code> hangs from the top, and{' '}
          <Code>&quot;left&quot;</Code> and <Code>&quot;right&quot;</Code> are side panels.
        </P>
        <Demo>
          {(['down', 'up', 'left', 'right'] as const).map((direction) => (
            <Drawer.Root key={direction} swipeDirection={direction}>
              <Drawer.Trigger render={<Button variant="soft" />}>
                {direction === 'down' ? 'Bottom' : direction === 'up' ? 'Top' : direction}
              </Drawer.Trigger>
              <Drawer.Content>
                <Drawer.Title>Notifications</Drawer.Title>
                <Drawer.Description size="2">
                  Swipe {direction} to dismiss, or press Esc.
                </Drawer.Description>
                <Actions />
              </Drawer.Content>
            </Drawer.Root>
          ))}
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>
          <Code>size</Code> (<Code>&quot;1&quot;</Code> to <Code>&quot;4&quot;</Code>, which can be
          responsive) sets the padding and corner radius, as on Dialog. It is{' '}
          <Code>&quot;3&quot;</Code> unless set. An Inset bleeds through it to the drawer&apos;s
          edges; other content can read it from <Code>--drawer-content-padding</Code>.
        </P>
        <Demo>
          {drawerSizes.map((size) => (
            <Drawer.Root key={size} swipeDirection="right">
              <Drawer.Trigger render={<Button variant="soft" />}>Size {size}</Drawer.Trigger>
              <Drawer.Content size={size}>
                <Drawer.Title size={size === '1' ? '3' : size === '2' ? '4' : '5'}>
                  Notifications
                </Drawer.Title>
                <Drawer.Description size={size === '1' ? '2' : '3'}>
                  You are all caught up.
                </Drawer.Description>
                <Actions />
              </Drawer.Content>
            </Drawer.Root>
          ))}
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <P>
          A side drawer fills the viewport&apos;s height and is at most 420px wide; a top or bottom
          one fills its width, up to 600px. <Code>width</Code>, <Code>minWidth</Code>,{' '}
          <Code>maxWidth</Code>, <Code>height</Code>, <Code>minHeight</Code> and{' '}
          <Code>maxHeight</Code> work as on Box.
        </P>
        <Demo>
          <Drawer.Root swipeDirection="right">
            <Drawer.Trigger render={<Button variant="soft" />}>Narrow</Drawer.Trigger>
            <Drawer.Content maxWidth="300px">
              <Drawer.Title>Notifications</Drawer.Title>
              <Drawer.Description size="2">You are all caught up.</Drawer.Description>
              <Actions />
            </Drawer.Content>
          </Drawer.Root>
          <Drawer.Root>
            <Drawer.Trigger render={<Button variant="soft" />}>Full-width sheet</Drawer.Trigger>
            <Drawer.Content maxWidth="none">
              <Drawer.Title>Release notes</Drawer.Title>
              {Array.from({ length: 12 }, (_, i) => (
                <Text key={i} render={<p />} size="2" mb="3">
                  Version 1.{12 - i}. Faster search, a clearer settings page, and fixes for
                  exporting reports with many attachments.
                </Text>
              ))}
              <Actions>Done</Actions>
            </Drawer.Content>
          </Drawer.Root>
        </Demo>
      </Section>

      <Section {...toc[4]}>
        <P>
          <Code>snapPoints</Code> on <Code>Drawer.Root</Code> stop a top or bottom drawer part-way:
          numbers from 0 to 1 are fractions of the viewport&apos;s height, larger numbers are
          pixels, and strings take <Code>px</Code> or <Code>rem</Code>. Give the content the height
          of the largest one, and it scrolls once the drawer is fully open. A fast swipe can skip a
          point unless <Code>snapToSequentialPoints</Code> is set; <Code>snapPoint</Code> with{' '}
          <Code>onSnapPointChange</Code> controls it.
        </P>
        <Demo>
          <Drawer.Root snapPoints={['200px', 1]}>
            <Drawer.Trigger render={<Button variant="soft" />}>Snap points</Drawer.Trigger>
            <Drawer.Content height="calc(100dvh - 48px)">
              <Drawer.Title>Release notes</Drawer.Title>
              <Drawer.Description size="2" mb="4">
                Drag up to see the rest.
              </Drawer.Description>
              {Array.from({ length: 14 }, (_, i) => (
                <Text key={i} render={<p />} size="2" mb="3">
                  Version 1.{14 - i}. Faster search, a clearer settings page, and fixes for
                  exporting reports with many attachments.
                </Text>
              ))}
              <Actions>Done</Actions>
            </Drawer.Content>
          </Drawer.Root>
        </Demo>
      </Section>

      <Section {...toc[5]}>
        <P>
          A <Code>Drawer.Root</Code> inside another drawer&apos;s content opens over it. Only the
          outermost drawer has a backdrop, and the ones behind step back as it opens.{' '}
          <Code>Esc</Code> closes the top one first.
        </P>
        <Demo>
          <Drawer.Root>
            <Drawer.Trigger render={<Button variant="soft" />}>Nested</Drawer.Trigger>
            <Drawer.Content>
              <Drawer.Title>Notifications</Drawer.Title>
              <Drawer.Description size="2">You are all caught up.</Drawer.Description>
              <Flex gap="3" mt="4" justify="end">
                <Drawer.Root>
                  <Drawer.Trigger render={<Button variant="soft" color="gray" />}>
                    Customize
                  </Drawer.Trigger>
                  <Drawer.Content>
                    <Drawer.Title>Customize notifications</Drawer.Title>
                    <Drawer.Description size="2">
                      Choose which updates reach you.
                    </Drawer.Description>
                    <Actions />
                  </Drawer.Content>
                </Drawer.Root>
                <Drawer.Close render={<Button />}>Close</Drawer.Close>
              </Flex>
            </Drawer.Content>
          </Drawer.Root>
        </Demo>
      </Section>

      <Section {...toc[6]}>
        <P>
          <Code>modal={'{false}'}</Code> leaves the page usable while the drawer is open: there is
          no backdrop, the page still scrolls, and presses outside the drawer reach it (and close
          it, unless <Code>disablePointerDismissal</Code> is set).{' '}
          <Code>modal=&quot;trap-focus&quot;</Code> does the same but keeps the focus in the drawer.
        </P>
        <Demo>
          <Drawer.Root modal={false} disablePointerDismissal swipeDirection="right">
            <Drawer.Trigger render={<Button variant="soft" />}>Non-modal</Drawer.Trigger>
            <Drawer.Content>
              <Drawer.Title>Notes</Drawer.Title>
              <Drawer.Description size="2">
                The page behind stays usable until you close this.
              </Drawer.Description>
              <Actions />
            </Drawer.Content>
          </Drawer.Root>
        </Demo>
      </Section>

      <Section {...toc[7]}>
        <P>
          Wrap the page&apos;s main UI in <Code>Drawer.Indent</Code>, with a{' '}
          <Code>Drawer.IndentBackground</Code> before it and a <Code>Drawer.Provider</Code> around
          both and the drawers. While a drawer in the Provider is open the Indent steps back, scaled
          down with rounded corners, following the swipe. It is made for a bottom drawer.
        </P>
        <Demo layout="stretch">
          <Drawer.Provider>
            <Box position="relative" style={{ overflow: 'hidden' }}>
              <Drawer.IndentBackground />
              <Drawer.Indent>
                <Flex direction="column" align="center" gap="3" py="9">
                  <Text size="2" color="gray">
                    The page behind the drawer
                  </Text>
                  <Drawer.Root>
                    <Drawer.Trigger render={<Button />}>Open drawer</Drawer.Trigger>
                    <Drawer.Content>
                      <Drawer.Title>Notifications</Drawer.Title>
                      <Drawer.Description size="2">You are all caught up.</Drawer.Description>
                      <Actions />
                    </Drawer.Content>
                  </Drawer.Root>
                </Flex>
              </Drawer.Indent>
            </Box>
          </Drawer.Provider>
        </Demo>
        <CodeBlock>{`
<Drawer.Provider>
  <Drawer.IndentBackground />
  <Drawer.Indent>{/* the page */}</Drawer.Indent>

  <Drawer.Root>
    {/* … */}
  </Drawer.Root>
</Drawer.Provider>
`}</CodeBlock>
      </Section>

      <Section {...toc[8]}>
        <P>
          <Code>Drawer.SwipeArea</Code> inside the Root is an invisible strip along the edge the
          drawer comes from, which opens it when swiped inwards. It is fixed to the viewport&apos;s
          edge, 20px deep; change that with <Code>className</Code> or <Code>style</Code>. It
          isn&apos;t shown live here, since it would sit over this page&apos;s own edge.
        </P>
        <CodeBlock>{`
<Drawer.Root swipeDirection="right">
  <Drawer.SwipeArea />
  <Drawer.Content>
    <Drawer.Title>Notifications</Drawer.Title>
  </Drawer.Content>
</Drawer.Root>
`}</CodeBlock>
      </Section>

      <Section {...toc[9]}>
        <P>
          Put <Code>Drawer.VirtualKeyboardProvider</Code> inside the Root of a bottom drawer with
          form fields, around its Content, to keep the focused field visible when the software
          keyboard opens. It sets <Code>--drawer-keyboard-inset</Code> on the viewport, for a footer
          that should stay above the keyboard: use it with a fallback,{' '}
          <Code>var(--drawer-keyboard-inset, 0px)</Code>.
        </P>
        <Demo>
          <Drawer.Root>
            <Drawer.Trigger render={<Button variant="soft" />}>Form in a sheet</Drawer.Trigger>
            <Drawer.VirtualKeyboardProvider>
              <Drawer.Content>
                <Drawer.Title>Edit profile</Drawer.Title>
                <Drawer.Description size="2" mb="4">
                  Make changes to your profile.
                </Drawer.Description>
                <Field.Root>
                  <Field.Label>Name</Field.Label>
                  <Field.Control defaultValue="Freja Johnsen" />
                </Field.Root>
                <Actions>Save</Actions>
              </Drawer.Content>
            </Drawer.VirtualKeyboardProvider>
          </Drawer.Root>
        </Demo>
      </Section>
    </DocsPage>
  );
}
