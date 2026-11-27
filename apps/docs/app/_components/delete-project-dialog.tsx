'use client';

import { useState } from 'react';
import { AlertDialog, Button, Flex } from 'stomme';

/**
 * Keeps the dialog open while the deletion runs, with a spinner: a controlled
 * Root, and a loading Button in place of AlertDialog.Action. An async `action`
 * on the Action would keep the dialog open too, but shows no spinner.
 */
export function DeleteProjectDialog() {
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  return (
    <AlertDialog.Root
      open={open}
      onOpenChange={(next) => {
        if (!deleting) setOpen(next);
      }}
    >
      <AlertDialog.Trigger render={<Button color="red" variant="soft" />}>
        Delete project
      </AlertDialog.Trigger>
      <AlertDialog.Content maxWidth="450px">
        <AlertDialog.Title>Delete project</AlertDialog.Title>
        <AlertDialog.Description size="2">
          The project and its deployments will be deleted. This can&apos;t be undone.
        </AlertDialog.Description>
        <Flex gap="3" mt="4" justify="end">
          <AlertDialog.Cancel render={<Button variant="soft" color="gray" />} disabled={deleting}>
            Cancel
          </AlertDialog.Cancel>
          <Button
            color="red"
            loading={deleting}
            onClick={() => {
              setDeleting(true);
              setTimeout(() => {
                setDeleting(false);
                setOpen(false);
              }, 2000);
            }}
          >
            Delete project
          </Button>
        </Flex>
      </AlertDialog.Content>
    </AlertDialog.Root>
  );
}
