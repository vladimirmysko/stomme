'use client';

import { useState } from 'react';
import { Button, Field, Flex, Grid, Text } from 'stomme';

/** Two required fields that show their errors once the form is submitted. */
export function FieldValidationDemo() {
  const [sent, setSent] = useState(false);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
      onInput={() => {
        setSent(false);
      }}
    >
      <Flex direction="column" gap="4">
        <Grid columns={{ initial: '1', sm: '2' }} gap="5">
          <Field.Root>
            <Field.Label>Name</Field.Label>
            <Field.Control name="name" required placeholder="Ada Lovelace" />
            <Field.Description>Visible on your profile</Field.Description>
            <Field.Error match="valueMissing">Please enter your name</Field.Error>
          </Field.Root>
          <Field.Root>
            <Field.Label>Email</Field.Label>
            <Field.Control name="email" type="email" required placeholder="ada@example.com" />
            <Field.Error match="valueMissing">Please enter an email address</Field.Error>
            <Field.Error match="typeMismatch">
              That doesn&apos;t look like an email address
            </Field.Error>
          </Field.Root>
        </Grid>
        <Flex gap="3" align="center">
          <Button type="submit">Save</Button>
          {sent && (
            <Text size="2" color="gray" role="status">
              Saved
            </Text>
          )}
        </Flex>
      </Flex>
    </form>
  );
}
