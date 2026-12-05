import type { Metadata } from 'next';
import {
  AlertDialog,
  Button,
  Code,
  dialogAligns,
  dialogSizes,
  Flex,
  Strong,
} from '@vladimirmysko/stomme';

import { DeleteProjectDialog } from '../../_components/delete-project-dialog';
import { CodeBlock, Demo, DocsPage, P, Section } from '../../_components/docs-page';

export const metadata: Metadata = { title: 'Alert Dialog' };

const toc = [
  { id: 'usage-guidelines', title: 'Usage guidelines' },
  { id: 'size', title: 'Size' },
  { id: 'width', title: 'Width' },
  { id: 'align', title: 'Align' },
  { id: 'async-action', title: 'Async action' },
] as const;

/** The buttons at the bottom of the examples. */
function Actions({ action = 'Revoke access' }: { action?: string }) {
  return (
    <Flex gap="3" mt="4" justify="end">
      <AlertDialog.Cancel render={<Button variant="soft" color="gray" />}>
        Cancel
      </AlertDialog.Cancel>
      <AlertDialog.Action render={<Button color="red" />}>{action}</AlertDialog.Action>
    </Flex>
  );
}

export default function AlertDialogPage() {
  return (
    <DocsPage
      title="Alert Dialog"
      description="A modal confirmation that interrupts the user and expects a response. Base UI's AlertDialog, with Radix Themes' look."
      toc={toc}
    >
      <Demo>
        <AlertDialog.Root>
          <AlertDialog.Trigger render={<Button color="red" />}>Revoke access</AlertDialog.Trigger>
          <AlertDialog.Content maxWidth="450px">
            <AlertDialog.Title>Revoke access</AlertDialog.Title>
            <AlertDialog.Description size="2">
              Are you sure? This application will no longer be accessible and any existing sessions
              will be expired.
            </AlertDialog.Description>
            <Actions />
          </AlertDialog.Content>
        </AlertDialog.Root>
      </Demo>
      <CodeBlock title="Anatomy">{`
import { AlertDialog, Button } from '@vladimirmysko/stomme';

<AlertDialog.Root>
  <AlertDialog.Trigger render={<Button />} />
  <AlertDialog.Content>
    <AlertDialog.Title />
    <AlertDialog.Description />
    <AlertDialog.Cancel render={<Button />} />
    <AlertDialog.Action render={<Button />} />
  </AlertDialog.Content>
</AlertDialog.Root>
`}</CodeBlock>

      <Section {...toc[0]}>
        <P>
          <Strong>Ask before something that can&apos;t be undone.</Strong> An alert dialog
          can&apos;t be dismissed with a click outside it: the user answers with{' '}
          <Code>AlertDialog.Action</Code> or <Code>AlertDialog.Cancel</Code>, or presses{' '}
          <Code>Esc</Code>. Both buttons close it.
        </P>
        <P>
          <Strong>Cancel gets the focus</Strong> when it opens, as the safe choice, so a stray{' '}
          <Code>Enter</Code> doesn&apos;t confirm. Pass <Code>initialFocus</Code> to{' '}
          <Code>AlertDialog.Content</Code> to choose another element.
        </P>
        <P>
          <Strong>Style the buttons with </Strong>
          <Code>render</Code>: <Code>Trigger</Code>, <Code>Action</Code> and <Code>Cancel</Code> are
          behaviour only, and render a plain <Code>button</Code> without it.
        </P>
      </Section>

      <Section {...toc[1]}>
        <P>
          <Code>size</Code> (<Code>&quot;1&quot;</Code> to <Code>&quot;4&quot;</Code>, which can be
          responsive) sets the padding and corner radius. It is <Code>&quot;3&quot;</Code> unless
          set.
        </P>
        <Demo>
          {dialogSizes.map((size) => (
            <AlertDialog.Root key={size}>
              <AlertDialog.Trigger render={<Button variant="soft" />}>
                Size {size}
              </AlertDialog.Trigger>
              <AlertDialog.Content size={size} maxWidth="400px">
                <AlertDialog.Title size={size === '1' ? '3' : size === '2' ? '4' : '5'}>
                  Revoke access
                </AlertDialog.Title>
                <AlertDialog.Description size={size === '1' ? '2' : '3'}>
                  This application will no longer be accessible.
                </AlertDialog.Description>
                <Actions />
              </AlertDialog.Content>
            </AlertDialog.Root>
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
          <AlertDialog.Root>
            <AlertDialog.Trigger render={<Button variant="soft" />}>
              Default width
            </AlertDialog.Trigger>
            <AlertDialog.Content>
              <AlertDialog.Title>Revoke access</AlertDialog.Title>
              <AlertDialog.Description>
                This application will no longer be accessible and any existing sessions will be
                expired.
              </AlertDialog.Description>
              <Actions />
            </AlertDialog.Content>
          </AlertDialog.Root>
          <AlertDialog.Root>
            <AlertDialog.Trigger render={<Button variant="soft" />}>
              Long content
            </AlertDialog.Trigger>
            <AlertDialog.Content maxWidth="450px">
              <AlertDialog.Title>Terms of service changed</AlertDialog.Title>
              {Array.from({ length: 12 }, (_, i) => (
                <AlertDialog.Description key={i} size="2" mb="3">
                  Section {i + 1}. By continuing to use the service you accept the updated terms,
                  including the changes to data retention, billing and account deletion described
                  here.
                </AlertDialog.Description>
              ))}
              <Actions action="Accept" />
            </AlertDialog.Content>
          </AlertDialog.Root>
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
            <AlertDialog.Root key={align}>
              <AlertDialog.Trigger render={<Button variant="soft" />}>
                Align {align}
              </AlertDialog.Trigger>
              <AlertDialog.Content align={align} maxWidth="450px">
                <AlertDialog.Title>Revoke access</AlertDialog.Title>
                <AlertDialog.Description size="2">
                  This application will no longer be accessible.
                </AlertDialog.Description>
                <Actions />
              </AlertDialog.Content>
            </AlertDialog.Root>
          ))}
        </Demo>
      </Section>

      <Section {...toc[4]}>
        <P>
          <Code>AlertDialog.Action</Code> closes the dialog as soon as it is pressed. To keep it
          open while the work runs, control the Root and use a plain Button with{' '}
          <Code>loading</Code> instead, then close it when the work is done.
        </P>
        <Demo>
          <DeleteProjectDialog />
        </Demo>
        <CodeBlock>{`
const [open, setOpen] = useState(false);
const [deleting, setDeleting] = useState(false);

<AlertDialog.Root open={open} onOpenChange={(next) => !deleting && setOpen(next)}>
  <AlertDialog.Trigger render={<Button color="red" variant="soft" />}>
    Delete project
  </AlertDialog.Trigger>
  <AlertDialog.Content maxWidth="450px">
    <AlertDialog.Title>Delete project</AlertDialog.Title>
    <AlertDialog.Description size="2">…</AlertDialog.Description>
    <Flex gap="3" mt="4" justify="end">
      <AlertDialog.Cancel render={<Button variant="soft" color="gray" />} disabled={deleting}>
        Cancel
      </AlertDialog.Cancel>
      <Button
        color="red"
        loading={deleting}
        onClick={async () => {
          setDeleting(true);
          await deleteProject();
          setDeleting(false);
          setOpen(false);
        }}
      >
        Delete project
      </Button>
    </Flex>
  </AlertDialog.Content>
</AlertDialog.Root>
`}</CodeBlock>
      </Section>
    </DocsPage>
  );
}
