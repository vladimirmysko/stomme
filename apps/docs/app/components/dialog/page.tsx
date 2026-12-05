import type { Metadata } from 'next';
import {
  Button,
  Code,
  Dialog,
  dialogAligns,
  dialogSizes,
  Field,
  Flex,
  Strong,
  Text,
} from '@vladimirmysko/stomme';

import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Dialog' };

const toc = [
  { id: 'usage-guidelines', title: 'Usage guidelines' },
  { id: 'size', title: 'Size' },
  { id: 'width', title: 'Width' },
  { id: 'align', title: 'Align' },
  { id: 'non-modal', title: 'Non-modal' },
  { id: 'nested', title: 'Nested dialogs' },
] as const;

/** The buttons at the bottom of the examples. */
function Actions({ action = 'Save' }: { action?: string }) {
  return (
    <Flex gap="3" mt="4" justify="end">
      <Dialog.Close render={<Button variant="soft" color="gray" />}>Cancel</Dialog.Close>
      <Dialog.Close render={<Button />}>{action}</Dialog.Close>
    </Flex>
  );
}

function ProfileFields() {
  return (
    <Flex direction="column" gap="3">
      <Field.Root>
        <Field.Label>Name</Field.Label>
        <Field.Control defaultValue="Freja Johnsen" placeholder="Enter your full name" />
      </Field.Root>
      <Field.Root>
        <Field.Label>Email</Field.Label>
        <Field.Control
          type="email"
          defaultValue="freja@example.com"
          placeholder="Enter your email"
        />
      </Field.Root>
    </Flex>
  );
}

export default function DialogPage() {
  return (
    <DocsPage
      title="Dialog"
      description="A window over the page, for a task or details that need the user's attention. Base UI's Dialog, with Radix Themes' look."
      toc={toc}
    >
      <Demo>
        <Dialog.Root>
          <Dialog.Trigger render={<Button />}>Edit profile</Dialog.Trigger>
          <Dialog.Content maxWidth="450px">
            <Dialog.Title>Edit profile</Dialog.Title>
            <Dialog.Description size="2" mb="4">
              Make changes to your profile.
            </Dialog.Description>
            <ProfileFields />
            <Actions />
          </Dialog.Content>
        </Dialog.Root>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { Button, Dialog } from '@vladimirmysko/stomme';

<Dialog.Root>
  <Dialog.Trigger render={<Button />} />
  <Dialog.Content>
    <Dialog.Title />
    <Dialog.Description />
    <Dialog.Close render={<Button />} />
  </Dialog.Content>
</Dialog.Root>
`}</CodeBlock>

      <Section {...toc[0]}>
        <P>
          <Strong>Give every dialog a </Strong>
          <Code>Dialog.Title</Code>: it names the dialog for assistive technology. Add a{' '}
          <Code>Dialog.Description</Code> when the title alone doesn&apos;t say what the dialog is
          for.
        </P>
        <P>
          <Strong>It closes on </Strong>
          <Code>Esc</Code>, a press outside and <Code>Dialog.Close</Code>. Pass{' '}
          <Code>disablePointerDismissal</Code> to <Code>Dialog.Root</Code> when a stray click would
          lose work. To ask before something that can&apos;t be undone, use an Alert Dialog.
        </P>
        <P>
          <Strong>Focus goes to the first focusable element</Strong> when it opens, and back to the
          trigger when it closes. Pass <Code>initialFocus</Code> or <Code>finalFocus</Code> to{' '}
          <Code>Dialog.Content</Code> to choose others.
        </P>
        <P>
          <Strong>Style the buttons with </Strong>
          <Code>render</Code>: <Code>Trigger</Code> and <Code>Close</Code> are behaviour only, and
          render a plain <Code>button</Code> without it.
        </P>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>size</Code> (<Code>&quot;1&quot;</Code> to <Code>&quot;4&quot;</Code>, which can be
          responsive) sets the padding and corner radius. It is <Code>&quot;3&quot;</Code> unless
          set. An Inset bleeds through it to the popup&apos;s edges; other content can read it from{' '}
          <Code>--dialog-content-padding</Code>.
        </P>
        <Demo>
          {dialogSizes.map((size) => (
            <Dialog.Root key={size}>
              <Dialog.Trigger render={<Button variant="soft" />}>Size {size}</Dialog.Trigger>
              <Dialog.Content size={size} maxWidth="400px">
                <Dialog.Title size={size === '1' ? '3' : size === '2' ? '4' : '5'}>
                  Edit profile
                </Dialog.Title>
                <Dialog.Description size={size === '1' ? '2' : '3'}>
                  Make changes to your profile.
                </Dialog.Description>
                <Actions />
              </Dialog.Content>
            </Dialog.Root>
          ))}
        </Demo>
      </Section>

      <Section {...toc[2]}>
        <P>
          The popup fills the viewport&apos;s width up to <Code>maxWidth</Code>, 600px unless set.{' '}
          <Code>width</Code>, <Code>minWidth</Code>, <Code>height</Code>, <Code>minHeight</Code> and{' '}
          <Code>maxHeight</Code> work as on Box. Taller content scrolls with the page.
        </P>
        <Demo>
          <Dialog.Root>
            <Dialog.Trigger render={<Button variant="soft" />}>Default width</Dialog.Trigger>
            <Dialog.Content>
              <Dialog.Title>Edit profile</Dialog.Title>
              <Dialog.Description size="2" mb="4">
                Make changes to your profile.
              </Dialog.Description>
              <ProfileFields />
              <Actions />
            </Dialog.Content>
          </Dialog.Root>
          <Dialog.Root>
            <Dialog.Trigger render={<Button variant="soft" />}>Long content</Dialog.Trigger>
            <Dialog.Content maxWidth="450px">
              <Dialog.Title>Release notes</Dialog.Title>
              {Array.from({ length: 12 }, (_, i) => (
                <Text key={i} render={<p />} size="2" mb="3">
                  Version 1.{12 - i}. Faster search, a clearer settings page, and fixes for
                  exporting reports with many attachments.
                </Text>
              ))}
              <Flex mt="4" justify="end">
                <Dialog.Close render={<Button />}>Done</Dialog.Close>
              </Flex>
            </Dialog.Content>
          </Dialog.Root>
        </Demo>
      </Section>

      <Section {...toc[3]}>
        <P>
          <Code>align</Code> puts the popup in the middle of the viewport (
          <Code>&quot;center&quot;</Code>, the default) or near the top (
          <Code>&quot;start&quot;</Code>), so it doesn&apos;t move when its content changes height.
        </P>
        <Demo>
          {dialogAligns.map((align) => (
            <Dialog.Root key={align}>
              <Dialog.Trigger render={<Button variant="soft" />}>Align {align}</Dialog.Trigger>
              <Dialog.Content align={align} maxWidth="450px">
                <Dialog.Title>Edit profile</Dialog.Title>
                <Dialog.Description size="2">Make changes to your profile.</Dialog.Description>
                <Actions />
              </Dialog.Content>
            </Dialog.Root>
          ))}
        </Demo>
      </Section>

      <Section {...toc[4]}>
        <P>
          <Code>modal={'{false}'}</Code> on <Code>Dialog.Root</Code> leaves the page usable while
          the dialog is open: there is no backdrop, the page still scrolls, and presses outside the
          popup reach it (and close the dialog, unless <Code>disablePointerDismissal</Code> is set).{' '}
          <Code>modal=&quot;trap-focus&quot;</Code> does the same but keeps the focus in the dialog.
        </P>
        <Demo>
          <Dialog.Root modal={false} disablePointerDismissal>
            <Dialog.Trigger render={<Button variant="soft" />}>Non-modal</Dialog.Trigger>
            <Dialog.Content align="start" maxWidth="400px">
              <Dialog.Title>Notes</Dialog.Title>
              <Dialog.Description size="2">
                The page behind stays usable until you close this.
              </Dialog.Description>
              <Flex mt="4" justify="end">
                <Dialog.Close render={<Button variant="soft" color="gray" />}>Close</Dialog.Close>
              </Flex>
            </Dialog.Content>
          </Dialog.Root>
        </Demo>
      </Section>

      <Section {...toc[5]}>
        <P>
          A <Code>Dialog.Root</Code> inside another dialog&apos;s content opens over it. Only the
          outermost dialog has a backdrop, and <Code>Esc</Code> closes the top one first.
        </P>
        <Demo>
          <Dialog.Root>
            <Dialog.Trigger render={<Button variant="soft" />}>Notifications</Dialog.Trigger>
            <Dialog.Content maxWidth="450px">
              <Dialog.Title>Notifications</Dialog.Title>
              <Dialog.Description size="2">You are all caught up.</Dialog.Description>
              <Flex gap="3" mt="4" justify="end">
                <Dialog.Root>
                  <Dialog.Trigger render={<Button variant="soft" color="gray" />}>
                    Customize
                  </Dialog.Trigger>
                  <Dialog.Content maxWidth="400px">
                    <Dialog.Title>Customize notifications</Dialog.Title>
                    <Dialog.Description size="2">
                      Choose which updates reach you.
                    </Dialog.Description>
                    <Actions />
                  </Dialog.Content>
                </Dialog.Root>
                <Dialog.Close render={<Button />}>Close</Dialog.Close>
              </Flex>
            </Dialog.Content>
          </Dialog.Root>
        </Demo>
      </Section>
    </DocsPage>
  );
}
